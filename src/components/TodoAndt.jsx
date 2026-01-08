import { AppstoreAddOutlined, DeleteOutlined, SignatureOutlined } from '@ant-design/icons';
import { App, Button, Flex, Input, List, Modal } from 'antd';
import { useState } from 'react';

function TodoAndt() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentTodoId, setCurrentTodoId] = useState(null);
  const [value, setValue] = useState('');
  const [todos, setTodos] = useState([]);
  const [changeTodo, setChangeTodo] = useState('');

  function handleChange(id, text) {
    setCurrentTodoId(id);
    setIsModalOpen(true);
    setChangeTodo(text);
  }

  const handleOk = () => {
    setTodos(
      todos.map((todo) =>
        todo.id === Number(currentTodoId) ? { ...todo, text: changeTodo } : todo,
      ),
    );
    setIsModalOpen(false);
    setCurrentTodoId(null);
    setChangeTodo('');
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };

  function handleInput() {
    addTodo();
  }

  const deleteTodo = (idTodoDelete) => {
    const updateTodo = todos.filter((todo) => todo.id !== idTodoDelete);
    setTodos(updateTodo);
    console.log('Hello');
  };

  function addTodo() {
    if (!value.trim()) return;

    setTodos((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: value,
        completed: false,
      },
    ]);
    setValue('');
    showMessage();
  }

  const { message } = App.useApp();
  const showMessage = () => {
    message.success('Успешно добавлен');
  };

  return (
    <Flex vertical align="center" style={{ paddingTop: '50px' }}>
      <Flex>
        <Input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleInput()}
          style={{ width: '200px' }}
          placeholder="Что вам нужно сделать?"
          variant="filled"
        />
        <Button onClick={handleInput} color="purple" variant="solid">
          Добавить
          <AppstoreAddOutlined />
        </Button>
      </Flex>
      <List
        size="large "
        dataSource={todos}
        renderItem={(todo) => (
          <Flex justify="start">
            <List.Item>
              {todo.text}
              <Button danger>
                <DeleteOutlined onClick={() => deleteTodo(todo.id)} />
              </Button>
              <Button onClick={() => handleChange(todo.id, todo.title)}>
                <SignatureOutlined />
              </Button>
            </List.Item>
          </Flex>
        )}
      />
      <Modal
        title="Basic Modal"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}>
        <Input value={changeTodo} onChange={(e) => setChangeTodo(e.target.value)} />
      </Modal>
    </Flex>
  );
}

export default () => (
  <App>
    <TodoAndt />
  </App>
);
