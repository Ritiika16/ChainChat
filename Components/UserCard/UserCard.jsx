import React  from "react";
import Image from "next/image";

import Style from "./UserCard.module.css";
import images from "../../assets";

const UserCard = ({el, i, addFriend }) => {
    console.log("User data:", el);
    console.log("addFriend prop:", addFriend);
    console.log("Type of addFriend:", typeof addFriend);
    
    // Get the correct image name (img1, img2, etc.)
    const imageIndex = (i % 5) + 1; // Cycle through img1-img5
    const imageName = `img${imageIndex}`;
    const imageSrc = images[imageName] || images.user; // Fallback to user.png
    
    console.log("Image name:", imageName, "Image src:", imageSrc);
    
    return (
        <div className={Style.UserCard}>
            <div className={Style.UserCard_box}>
                <Image 
                className={Style.UserCard_box_img} src={imageSrc} alt="user" width={100} height={100} />

                <div className={Style.UserCard_box_info}>
                    <h3>{el.name}</h3>  
                    <p>{el.accountAddress.slice(0,25)}..</p>
                    <button onClick={() => {
                        console.log("Button clicked, addFriend type:", typeof addFriend);
                        if (typeof addFriend === 'function') {
                            addFriend({name: el.name, accountAddress: el.accountAddress});
                        } else {
                            console.error("addFriend is not a function, fallback to alert");
                            alert("Add friend function not available");
                        }
                    }}>Add Friend</button>
                </div>
            </div>
            <small className={Style.number}>{i + 1}</small>
        </div>
    )
} 
export default UserCard;