import React from 'react'
import Image from "next/image";

import Style from './Card.module.css';
import images from "../../../assets";
import Link from "next/link";

const Card = ({readMessage, el, i, readUser}) => {
  console.log("HOLA:",el);
  
  // Use address to get consistent image for each user
  const getUserImage = (address) => {
    if (!address) return images.user;
    // Use last character of address to pick image (0-9, a-f)
    const lastChar = address.slice(-1);
    const charCode = lastChar.charCodeAt(0);
    const imgNum = (charCode % 5) + 1; // 1-5
    return images[`img${imgNum}`] || images.user;
  };
  
  const handleClick = async (e) => {
    // Let the Link navigation happen first
    // Then fetch data in background
    try {
      if (readMessage && typeof readMessage === 'function') {
        await readMessage(el.pubkey);
      }
      if (readUser && typeof readUser === 'function') {
        await readUser(el.pubkey);
      }
    } catch (error) {
      console.error("Error fetching friend data:", error);
      // Don't throw - let the UI continue working
    }
  };
  
  return (
    <Link href={{pathname: "/", query: {name: `${el.name}`, address:`${el.pubkey}`}}}
    >
      <div className={Style.card} onClick={handleClick}>
        <div className={Style.Card_Box}>
          <div className={Style.Card_Box_left}>
            <Image 
              src={getUserImage(el.pubkey)}
              alt="username"
              width={50}
              height={50}
              className={Style.Card_Box_left_img}
            />
          </div>
          <div className={Style.Card_Box_right}>
            <div className={Style.Card_box_right_middle}>
              <h4>{el.name}</h4>
              <small>{el.pubkey.slice(21)}...</small>
            </div>
            <div className={Style.Card_box_right_end}>
              <small>{i+1}</small>
            </div>
          </div>
        </div>
      </div>  

    </Link>
  )
}

export default Card