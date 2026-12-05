import SockJS from "sockjs-client";
import Stomp from "stompjs";

let stompClient = null;

export const connectSocket = (
    onMessageReceived
) => {

    const socket =
        new SockJS(
            "http://localhost:8080/chat"
        );

    stompClient =
        Stomp.over(socket);

    stompClient.connect(
        {},
        () => {

            stompClient.subscribe(
                "/topic/messages",
                (message) => {

                    onMessageReceived(
                        JSON.parse(message.body)
                    );

                }
            );
        }
    );
};

export const sendMessage =
    (message)=>{

        if(stompClient){

            stompClient.send(
                "/app/chat",
                {},
                JSON.stringify(message)
            );

        }

    };

export const disconnectSocket =
    ()=>{
        if(stompClient){
            stompClient.disconnect();
        }
    };