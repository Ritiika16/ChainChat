import React , { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import Link from 'next/link';

import Style from './Chat.module.css'
import images from "../../../assets"
import { convertTime } from "../../../Utils/apiFeature";
import { Loader } from "../../index";

const Chat = ({
    functionName,
    readMessage,
    friendMsg,
    account,
    userName,
    loading,
    currentUserName,
    currentUserAddress
}) => {
    const [message, setMessage] = useState('');
    const [chatData, setChatData] = useState({
        name: "",
        address: ""
    });

    const router = useRouter();
    const chatBoxRef = React.useRef(null);

    useEffect(() => {
        if (!router.isReady) return;
        setChatData({
            name: router.query.name || "",
            address: router.query.address || ""
        });
    }, [router.isReady, router.query.name, router.query.address]);

    // Auto-scroll to bottom when messages change
    useEffect(() => {
        if (chatBoxRef.current) {
            chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
        }
    }, [friendMsg]);

    // Auto-refresh messages every 3 seconds when chat is open
    useEffect(() => {
        if (!chatData.address) return;
        
        const interval = setInterval(() => {
            if (readMessage && chatData.address) {
                readMessage(chatData.address);
            }
        }, 3000);
        
        return () => clearInterval(interval);
    }, [chatData.address, readMessage]);

    // Get consistent image based on address
    const getUserImage = (address) => {
        if (!address) return images.user;
        const lastChar = address.slice(-1);
        const charCode = lastChar.charCodeAt(0);
        const imgNum = (charCode % 5) + 1;
        return images[`img${imgNum}`] || images.user;
    };
    
    const friendImage = getUserImage(chatData.address);
    const myImage = getUserImage(account);

    return (
        <div className={Style.Chat}>
            {/* Selected Friend Info Header */}
            {chatData.name && chatData.address ? (
                <div className={Style.Chat_user_info}>
                    <Image src={friendImage} alt="user" width={70} height={70} style={{ borderRadius: '50%' }} />
                    <div className={Style.Chat_user_info_box}>
                        <h4>{chatData.name}</h4>
                        <p className={Style.Show}>{chatData.address?.slice(0, 30)}...</p>
                    </div>
                </div>
            ) : (
                <div className={Style.Chat_user_info}>
                    <p>Select a friend from the list to start chatting</p>
                </div>
            )}

            {/* Chat Messages - Scrollable Area */}
            <div className={Style.Chat_box_box} ref={chatBoxRef}>
                <div className={Style.Chat_box}>
                    <div className={Style.Chat_box_left}>
                        {friendMsg && Array.isArray(friendMsg) && friendMsg.length > 0 ? (
                            friendMsg.map((el, i) => (
                                <div key={i} className={Style.message_container}>
                                    {el.sender == chatData.address ? (
                                        <div className={`${Style.Chat_box_left_title} ${Style.friend_message}`}>
                                            <Image
                                                src={friendImage}
                                                alt="friend"
                                                width={40}
                                                height={40}
                                                style={{ borderRadius: '50%' }}
                                            />
                                            <div className={Style.message_content}>
                                                <span className={Style.message_sender}>{chatData.name}</span>
                                                <small className={Style.message_time}>{convertTime(el.timestamp)}</small>
                                                <p className={Style.message_text}>{el.msg}</p>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className={`${Style.Chat_box_left_title} ${Style.my_message}`}>
                                            <Image
                                                src={myImage}
                                                alt="me"
                                                width={40}
                                                height={40}
                                                style={{ borderRadius: '50%' }}
                                            />
                                            <div className={Style.message_content}>
                                                <span className={Style.message_sender}>{userName || "You"}</span>
                                                <small className={Style.message_time}>{convertTime(el.timestamp)}</small>
                                                <p className={Style.message_text}>{el.msg}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))
                        ) : chatData.name ? (
                            <div className={Style.no_messages}>
                                <p>No messages yet. Start a conversation with {chatData.name}!</p>
                            </div>
                        ) : null}
                    </div>
                </div>
            </div>

            {/* Send Message Input - Fixed at Bottom */}
            {chatData.name && chatData.address ? (
                <div className={Style.Chat_box_send}>
                    <div className={Style.Chat_box_send_img}>
                        <Image src={images.smile} alt="smile" width={30} height={30} />
                        <input 
                            type="text" 
                            placeholder="Type a message..." 
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyPress={(e) => {
                                if (e.key === 'Enter' && message.trim()) {
                                    functionName({msg: message, address: chatData.address});
                                    setMessage('');
                                    setTimeout(() => {
                                        if (readMessage && chatData.address) {
                                            readMessage(chatData.address);
                                        }
                                    }, 2000);
                                }
                            }}
                        />
                        <Image src={images.files} alt="file" width={30} height={30} />
                        {loading ? (
                            <Loader />
                        ) : (
                            <Image 
                                src={images.send} 
                                alt="send" 
                                width={30} 
                                height={30} 
                                onClick={() => {
                                    if (message.trim()) {
                                        functionName({msg: message, address: chatData.address});
                                        setMessage('');
                                        setTimeout(() => {
                                            if (readMessage && chatData.address) {
                                                readMessage(chatData.address);
                                            }
                                        }, 2000);
                                    }
                                }}
                                style={{cursor: 'pointer'}}
                            />
                        )}
                    </div>
                </div>
            ) : null}
        </div>
    );
}

export default Chat