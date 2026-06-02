import React, { useState, useContext } from "react";
import Image from "next/image";

import Style from './Friend.module.css';
import images from "../../assets";
import Chat from "../Friend/Chat/Chat";
import Card from "../Friend/Card/Card";


import { ChatAppContext } from "../../Context/ChatAppContext";

const Friend = () => {
    // const { currentAccount } = useContext(ChatAppContext);
    
    const { 
        sendMessage, 
        account, 
        friendLists, 
        readMessage, 
        userName, 
        loading, 
        currentUserName, 
        currentUserAddress,
        readUser,
        friendMsg,
    } = useContext(ChatAppContext);
    console.log(friendLists)
    return (
        <div className={Style.Friend}>
            <div className={Style.Friend_box}>
                <div className={Style.Friend_box_left}>
                    {friendLists && friendLists.length > 0 ? (
                        friendLists.map((el, i) => (
                            <Card 
                                key={i + 1} 
                                el={el} 
                                i={i}
                                readMessage={readMessage}
                                readUser={readUser}
                            />
                        ))
                    ) : (
                        <p>No friends yet. Add friends from All Users page.</p>
                    )}
                </div>
                <div className={Style.Friend_box_right}>
                    <Chat 
                    functionName={sendMessage}
                    readMessage={readMessage}
                    friendMsg={friendMsg}
                    account={account}
                    userName={userName}
                    loading={loading}
                    currentUserName={currentUserName}
                    currentUserAddress={currentUserAddress}
                    />
                </div>
            </div>
        </div>
    )
}
export default Friend;