import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';

import { type ChatMessage } from '../hooks/useChat';
import { useChat } from '../hooks/useChat';

interface NicknameFormValues {
  nickname: string;
}

interface MessageFormValues {
  text: string;
}

export const Chat = () => {
  const { nickname, messages, isConnected, isJoining, error, connect, disconnect, sendMessage } = useChat();
  const nicknameForm = useForm<NicknameFormValues>({
    defaultValues: {
      nickname: '',
    },
  });
  const messageForm = useForm<MessageFormValues>({
    defaultValues: {
      text: '',
    },
  });
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleNicknameSubmit = nicknameForm.handleSubmit(async (values: NicknameFormValues) => {
    connect(values.nickname);
  });

  const handleMessageSubmit = messageForm.handleSubmit(async (values: MessageFormValues) => {
    const isSent = sendMessage(values.text);

    if (isSent) {
      messageForm.reset({ text: '' });
    }
  });

  return (
    <section className="panel panel--chat">
      <div className="panel__header">
        <div>
          <h2>Чат читателей</h2>
          <p className="panel__subtitle">Обмен сообщениями через Socket.IO по никнейму.</p>
        </div>
        {isConnected ? <span className="badge">@{nickname}</span> : null}
      </div>

      {!isConnected ? (
        <form className="chat-auth" onSubmit={handleNicknameSubmit}>
          <label className="field field--full">
            <span>Никнейм</span>
            <input
              type="text"
              placeholder="Введите никнейм"
              {...nicknameForm.register('nickname', { required: 'Введите никнейм.' })}
            />
            {nicknameForm.formState.errors.nickname ? (
              <small className="field__error">{nicknameForm.formState.errors.nickname.message}</small>
            ) : null}
          </label>

          {error ? <p className="status status--error">{error}</p> : null}

          <button className="button" disabled={isJoining} type="submit">
            {isJoining ? 'Подключение...' : 'Войти в чат'}
          </button>
        </form>
      ) : (
        <>
          <div className="chat-toolbar">
            <span className="status status--success">Вы подключены к серверу.</span>
            <button className="button button--secondary" type="button" onClick={disconnect}>
              Выйти
            </button>
          </div>

          <div className="chat-messages">
            {messages.length === 0 ? <p className="status">Сообщений пока нет.</p> : null}
            {messages.map((message: ChatMessage) => (
              <article key={message.id} className={`chat-message${message.isSystem ? ' chat-message--system' : ''}`}>
                <div className="chat-message__meta">
                  <strong>{message.nickname}</strong>
                  <span>{new Date(message.createdAt).toLocaleTimeString('ru-RU')}</span>
                </div>
                <p>{message.text}</p>
              </article>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form className="chat-form" onSubmit={handleMessageSubmit}>
            <label className="field field--full">
              <span>Сообщение</span>
              <textarea
                rows={3}
                placeholder="Напишите сообщение"
                {...messageForm.register('text', { required: 'Введите сообщение.' })}
              />
              {messageForm.formState.errors.text ? (
                <small className="field__error">{messageForm.formState.errors.text.message}</small>
              ) : null}
            </label>
            <button className="button" type="submit">
              Отправить
            </button>
          </form>
        </>
      )}
    </section>
  );
};
