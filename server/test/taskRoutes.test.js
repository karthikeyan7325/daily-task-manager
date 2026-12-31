import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import Task from '../models/Task.js';
import app from '../app.js';

let server;
let baseUrl;
const originalFind = Task.find;
const originalCreate = Task.create;
const originalFindByIdAndUpdate = Task.findByIdAndUpdate;
const originalFindByIdAndDelete = Task.findByIdAndDelete;

before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, resolve);
  });

  const address = server.address();
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  Task.find = originalFind;
  Task.create = originalCreate;
  Task.findByIdAndUpdate = originalFindByIdAndUpdate;
  Task.findByIdAndDelete = originalFindByIdAndDelete;

  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test('GET returns tasks from the model', async () => {
  const expectedTasks = [{ _id: 'task-1', title: 'Learn Express', completed: false }];
  Task.find = async () => expectedTasks;

  const response = await fetch(`${baseUrl}/api/tasks`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), expectedTasks);
});

test('POST creates a task with its completed value', async () => {
  Task.create = async (task) => ({ _id: 'task-2', ...task });

  const response = await fetch(`${baseUrl}/api/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: '  Learn MongoDB  ', completed: true }),
  });

  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), {
    _id: 'task-2',
    title: 'Learn MongoDB',
    completed: true,
  });
});

test('POST rejects a missing title and non-boolean completed value', async () => {
  const missingTitleResponse = await fetch(`${baseUrl}/api/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed: false }),
  });
  assert.equal(missingTitleResponse.status, 400);

  const invalidCompletedResponse = await fetch(`${baseUrl}/api/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Learn MongoDB', completed: 'no' }),
  });
  assert.equal(invalidCompletedResponse.status, 400);
});

test('PUT updates a task title and validates IDs and titles', async () => {
  Task.findByIdAndUpdate = async (id, fields) => ({
    _id: id,
    title: fields.title,
    completed: false,
  });

  const updateResponse = await fetch(
    `${baseUrl}/api/tasks/507f1f77bcf86cd799439011`,
    {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: '  Updated title  ' }),
    },
  );
  assert.equal(updateResponse.status, 200);
  assert.deepEqual(await updateResponse.json(), {
    _id: '507f1f77bcf86cd799439011',
    title: 'Updated title',
    completed: false,
  });

  const invalidIdResponse = await fetch(`${baseUrl}/api/tasks/not-an-id`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Updated title' }),
  });
  assert.equal(invalidIdResponse.status, 400);

  const emptyTitleResponse = await fetch(
    `${baseUrl}/api/tasks/507f1f77bcf86cd799439011`,
    {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: '   ' }),
    },
  );
  assert.equal(emptyTitleResponse.status, 400);

  Task.findByIdAndUpdate = async () => null;
  const missingTaskResponse = await fetch(
    `${baseUrl}/api/tasks/507f1f77bcf86cd799439011`,
    {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Updated title' }),
    },
  );
  assert.equal(missingTaskResponse.status, 404);
});

test('PATCH updates completed status and rejects invalid values or IDs', async () => {
  Task.findByIdAndUpdate = async (id, fields) => ({
    _id: id,
    title: 'Updated task',
    completed: fields.completed,
  });

  const updateResponse = await fetch(
    `${baseUrl}/api/tasks/507f1f77bcf86cd799439011`,
    {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: true }),
    },
  );
  assert.equal(updateResponse.status, 200);
  assert.deepEqual(await updateResponse.json(), {
    _id: '507f1f77bcf86cd799439011',
    title: 'Updated task',
    completed: true,
  });

  const invalidIdResponse = await fetch(`${baseUrl}/api/tasks/not-an-id`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed: true }),
  });
  assert.equal(invalidIdResponse.status, 400);

  const invalidStatusResponse = await fetch(
    `${baseUrl}/api/tasks/507f1f77bcf86cd799439011`,
    {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: 'yes' }),
    },
  );
  assert.equal(invalidStatusResponse.status, 400);

  Task.findByIdAndUpdate = async () => null;
  const missingTaskResponse = await fetch(
    `${baseUrl}/api/tasks/507f1f77bcf86cd799439011`,
    {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: false }),
    },
  );
  assert.equal(missingTaskResponse.status, 404);
});

test('DELETE removes a task and validates IDs and missing tasks', async () => {
  Task.findByIdAndDelete = async (id) => ({ _id: id });

  const deleteResponse = await fetch(
    `${baseUrl}/api/tasks/507f1f77bcf86cd799439011`,
    { method: 'DELETE' },
  );
  assert.equal(deleteResponse.status, 200);
  assert.deepEqual(await deleteResponse.json(), {
    message: 'Task deleted successfully.',
  });

  const invalidIdResponse = await fetch(`${baseUrl}/api/tasks/not-an-id`, {
    method: 'DELETE',
  });
  assert.equal(invalidIdResponse.status, 400);

  Task.findByIdAndDelete = async () => null;
  const missingTaskResponse = await fetch(
    `${baseUrl}/api/tasks/507f1f77bcf86cd799439011`,
    { method: 'DELETE' },
  );
  assert.equal(missingTaskResponse.status, 404);
});

test('database errors return safe server errors', async () => {
  Task.find = async () => {
    throw new Error('database connection detail');
  };
  Task.findByIdAndUpdate = async () => {
    throw new Error('database connection detail');
  };
  Task.findByIdAndDelete = async () => {
    throw new Error('database connection detail');
  };
  Task.create = async () => {
    throw new Error('database connection detail');
  };

  const getResponse = await fetch(`${baseUrl}/api/tasks`);
  assert.equal(getResponse.status, 500);
  assert.deepEqual(await getResponse.json(), { message: 'Could not load tasks.' });

  const postResponse = await fetch(`${baseUrl}/api/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Learn MongoDB' }),
  });
  assert.equal(postResponse.status, 500);
  assert.deepEqual(await postResponse.json(), { message: 'Could not create task.' });

  const putResponse = await fetch(
    `${baseUrl}/api/tasks/507f1f77bcf86cd799439011`,
    {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Updated title' }),
    },
  );
  assert.equal(putResponse.status, 500);

  const patchResponse = await fetch(
    `${baseUrl}/api/tasks/507f1f77bcf86cd799439011`,
    {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: true }),
    },
  );
  assert.equal(patchResponse.status, 500);

  const deleteResponse = await fetch(
    `${baseUrl}/api/tasks/507f1f77bcf86cd799439011`,
    { method: 'DELETE' },
  );
  assert.equal(deleteResponse.status, 500);
});
