import { useEffect, useRef, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import io from "socket.io-client";

const SOCKET_URL = "wss://echo.websocket.org";
const SOCKET_IO_URL = "https://socket-io-chat.now.sh";

export function SocketScreen() {
  const [wsMessage, setWsMessage] = useState("");
  const [todo, setTodo] = useState("");
  const [messages, setMessages] = useState<string[]>([]);
  const [isSocketConnected, setIsSocketConnected] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);
  const socketIoRef = useRef<ReturnType<typeof io> | null>(null);

  useEffect(() => {
    wsRef.current = new WebSocket(SOCKET_URL);

    wsRef.current.onopen = () => setMessages((prev) => [...prev, "WebSocket 연결됨"]);
    wsRef.current.onmessage = (event) => setMessages((prev) => [...prev, `WS: ${event.data}`]);
    wsRef.current.onerror = () => setMessages((prev) => [...prev, "WebSocket 에러"]);
    wsRef.current.onclose = () => setMessages((prev) => [...prev, "WebSocket 끊김"]);

    socketIoRef.current = io(SOCKET_IO_URL, {
      transports: ["websocket", "polling"],
      timeout: 5000,
    });

    socketIoRef.current.on("connect", () => {
      setIsSocketConnected(true);
      setMessages((prev) => [...prev, "Socket.IO 연결됨"]);
    });
    socketIoRef.current.on("message", (msg: string) =>
      setMessages((prev) => [...prev, `Socket.IO: ${msg}`]),
    );
    socketIoRef.current.on("connect_error", (error) => {
      setIsSocketConnected(false);
      setMessages((prev) => [...prev, `Socket.IO 연결 실패: ${error.message || "unknown error"}`]);
    });
    socketIoRef.current.on("disconnect", (reason) => {
      setIsSocketConnected(false);
      setMessages((prev) => [...prev, `Socket.IO 연결 종료: ${reason}`]);
    });

    return () => {
      wsRef.current?.close();
      socketIoRef.current?.disconnect();
    };
  }, []);

  const sendWs = () => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(wsMessage);
      setMessages((prev) => [...prev, `보냄: ${wsMessage}`]);
      setWsMessage("");
    }
  };

  const sendSocketIo = () => {
    if (!todo.trim()) {
      setMessages((prev) => [...prev, "Socket.IO 전송 실패: 빈 메시지"]);
      return;
    }

    if (!isSocketConnected || !socketIoRef.current?.connected) {
      setMessages((prev) => [...prev, "Socket.IO 전송 실패: 서버 연결 안 됨"]);
      return;
    }

    socketIoRef.current.emit("message", todo);
    setMessages((prev) => [...prev, `Socket.IO 보냄: ${todo}`]);
    setTodo("");
  };

  return (
    <View className="flex-1 bg-black-500 p-4">
      <Text className="mb-3 text-xl font-bold">WebSocket + Socket.IO 데모</Text>
      <TextInput
        className="mb-2 rounded border p-2"
        placeholder="WebSocket 메시지"
        value={wsMessage}
        onChangeText={setWsMessage}
      />
      <Pressable onPress={sendWs} className="mb-4 rounded bg-blue-500 p-2">
        <Text className="text-white">WebSocket 전송</Text>
      </Pressable>

      <TextInput
        className="mb-2 rounded border p-2"
        placeholder="Socket.IO 이벤트 메시지"
        value={todo}
        onChangeText={setTodo}
      />
      <Text className="mb-2 text-sm text-white">
        Socket.IO 상태: {isSocketConnected ? "connected" : "disconnected"}
      </Text>
      <Pressable
        onPress={sendSocketIo}
        className={`mb-4 rounded p-2 ${isSocketConnected ? "bg-indigo-500" : "bg-gray-500"}`}
      >
        <Text className="text-white">Socket.IO 전송</Text>
      </Pressable>

      <Text className="mb-2 mt-3 text-lg font-semibold">로그</Text>
      <View className="h-64 rounded border p-2">
        {messages.map((message, index) => (
          <Text key={`${message}-${index}`} className="mb-1 text-sm">
            {message}
          </Text>
        ))}
      </View>
    </View>
  );
}
