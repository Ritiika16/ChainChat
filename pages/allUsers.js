import React, { useState, useEffect, useContext } from "react";

// INTERNAL IMPORT 
import { UserCard  } from "@/Components/index";
import Style from "../styles/allUsers.module.css";
import { ChatAppContext } from "../Context/ChatAppContext";


const allUsers = () => {
    console.log("allUsers component rendering...");
    
    const { userLists, addFriends } = useContext(ChatAppContext);
    
    console.log("userLists:", userLists);
    console.log("addFriends type:", typeof addFriends);
    
    return (
        <div>
            <div className={Style.allUsers_info}>
                <h1> Find Your Friends </h1>
                <p>Users count: {userLists?.length || 0}</p>
            </div>
            <div className={Style.allUser}>
                {userLists && userLists.length > 0 ? (
                    userLists.map((el, i) => (
                        <UserCard key={i + 1} el={el} i={i} addFriend={addFriends} />
                    ))
                ) : (
                    <p>No users found. Make sure you're connected to wallet.</p>
                )} 
            </div>
        </div>
    )
};

export default allUsers ;