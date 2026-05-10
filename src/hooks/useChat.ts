import { useCallback, useEffect, useRef, useState } from 'react';
import { io, type Socket } from 'socket.io-client';

export const CHAT_SOCKET_URL = 'ws://158.160.203.172:8081';

export interface ChatMessage {
  id: string;
  nickname: string;
  text: string;
  createdAt: string;
  isSystem?: boolean;
}

const createMessageId = (): string => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
};

const normalizeChatMessage = (payload: unknown, isSystem = false): ChatMessage => {
  if (typeof payload === 'string') {
    return {
      id: createMessageId(),
      nickname: isSystem ? 'Система' : 'Гость',
      text: payload,
      createdAt: new Date().toISOString(),
      isSystem,
    };
  }

  if (payload && typeof payload === 'object') {
    const data = payload as {
      id?: string | number;
      nickname?: string;
      user?: string;
      author?: string;
      text?: string;
      message?: string;
      content?: string;
      createdAt?: string;
      timestamp?: string;
      isSystem?: boolean;
    };

    return {
      id: String(data.id ?? createMessageId()),
      nickname: data.nickname ?? data.user ?? data.author ?? (isSystem ? 'Система' : 'Гость'),
      text: data.text ?? data.message ?? data.content ?? '',
      createdAt: data.createdAt ?? data.timestamp ?? new Date().toISOString(),
      isSystem: data.isSystem ?? isSystem,
    };
  }

  return {
    id: createMessageId(),
    nickname: isSystem ? 'Система' : 'Гость',
    text: 'Получено сообщение в неизвестном формате.',
    createdAt: new Date().toISOString(),
    isSystem: true,
  };
};

const normalizeHistory = (payload: unknown): ChatMessage[] => {
  if (!Array.isArray(payload)) {
    return [];
  }

  return payload.map((message) => normalizeChatMessage(message));
};

const dedupeMessages = (messages: ChatMessage[]): ChatMessage[] => {
  const registry = new Map<string, ChatMessage>();

  messages.forEach((message) => {
    registry.set(message.id, message);
  });

  return Array.from(registry.values()).sort(
    (left, right) => new Date(left.createdAt).getTime() - new Date(right.createdAt).getTime(),
  );
};

export const useChat = () => {
  const socketRef = useRef<Socket | null>(null);
  const [nickname, setNickname] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [isJoining, setIsJoining] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const appendMessage = useCallback((payload: unknown, isSystem = false) => {
    const nextMessage = normalizeChatMessage(payload, isSystem);
    setMessages((currentMessages: ChatMessage[]) => dedupeMessages([...currentMessages, nextMessage]));
  }, []);

  const replaceHistory = useCallback((payload: unknown) => {
    setMessages(dedupeMessages(normalizeHistory(payload)));
  }, []);

  const cleanupSocket = useCallback(() => {
    const socket = socketRef.current;

    if (!socket) {
      return;
    }

    socket.removeAllListeners();
    socket.disconnect();
    socketRef.current = null;
  }, []);

  const connect = useCallback(
    (nextNickname: string) => {
      const trimmedNickname = nextNickname.trim();

      if (!trimmedNickname) {
        setError('Введите никнейм, чтобы подключиться к чату.');
        return;
      }

      cleanupSocket();
      setError(null);
      setIsJoining(true);
      setMessages([]);

      const socket = io(CHAT_SOCKET_URL, {
        autoConnect: false,
        transports: ['websocket'],
        auth: {
          nickname: trimmedNickname,
        },
        query: {
          nickname: trimmedNickname,
        },
      });

      socketRef.current = socket;

      socket.on('connect', () => {
        setNickname(trimmedNickname);
        setIsConnected(true);
        setIsJoining(false);
        socket.emit('join', { nickname: trimmedNickname });
      });

      socket.on('disconnect', (reason) => {
        setIsConnected(false);
        setIsJoining(false);

        if (reason !== 'io client disconnect') {
          setError('Соединение с чатом потеряно.');
        }
      });

      socket.on('connect_error', (connectionError: Error) => {
        setIsConnected(false);
        setIsJoining(false);
        setError(connectionError.message || 'Не удалось подключиться к чату.');
      });

      socket.on('message', (payload: unknown) => {
        appendMessage(payload);
      });

      socket.on('chat:message', (payload: unknown) => {
        appendMessage(payload);
      });

      socket.on('system', (payload: unknown) => {
        appendMessage(payload, true);
      });

      socket.on('chat:system', (payload: unknown) => {
        appendMessage(payload, true);
      });

      socket.on('history', (payload: unknown) => {
        replaceHistory(payload);
      });

      socket.on('messages', (payload: unknown) => {
        replaceHistory(payload);
      });

      socket.on('chat:history', (payload: unknown) => {
        replaceHistory(payload);
      });

      socket.connect();
    },
    [appendMessage, cleanupSocket, replaceHistory],
  );

  const disconnect = useCallback(() => {
    cleanupSocket();
    setNickname('');
    setMessages([]);
    setIsConnected(false);
    setIsJoining(false);
    setError(null);
  }, [cleanupSocket]);

  const sendMessage = useCallback(
    (text: string) => {
      const socket = socketRef.current;
      const trimmedText = text.trim();

      if (!socket || !isConnected || !trimmedText) {
        return false;
      }

      const outgoingMessage: ChatMessage = {
        id: createMessageId(),
        nickname,
        text: trimmedText,
        createdAt: new Date().toISOString(),
      };

      appendMessage(outgoingMessage);

      socket.emit('message', {
        id: outgoingMessage.id,
        nickname,
        text: trimmedText,
        createdAt: outgoingMessage.createdAt,
      });

      return true;
    },
    [appendMessage, isConnected, nickname],
  );

  useEffect(() => {
    return () => {
      cleanupSocket();
    };
  }, [cleanupSocket]);

  return {
    nickname,
    messages,
    isConnected,
    isJoining,
    error,
    connect,
    disconnect,
    sendMessage,
  };
};
