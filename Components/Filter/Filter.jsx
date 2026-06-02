import React,{useState, useContext}  from "react";
import Image from "next/image";

//INERNAL IMPORT
import Style from './Filter.module.css';
import images from '../../assets';
import { ChatAppContext } from '../../Context/ChatAppContext';
import { Model } from "../index";

const Filter = () => {
    const { account , addFriends } = useContext(ChatAppContext);
    const [addFriend , setAddFriend] = useState(false);
    return (
        <div className={Style.Filter}>
            <div className={Style.Filter_box}>
                <div className={Style.Filter_box_left}>
                    <div className={Style.Filter_box_left_search}>
                        <Image src={images.search} alt="search" width={20} height={20} />
                        <input type="text" placeholder="search.." /> 
                    </div>
                </div>
                <div className={Style.Filter_box_right}>
                    <button>
                        <Image src={images.clear} alt="clear" width={20} height={20} />
                        CLEAR CHAT
                    </button>
                    <button onClick={() => setAddFriend(true)}>
                        <Image src={images.addfriend} alt="Add friend" width={20} height={20} />
                        ADD FRIEND
                    </button>
                </div>
            </div>
            {/* Add Friend Model */}
            {addFriend && (
                <div className={Style.Filter_model}>
                    <Model openBox={setAddFriend} 
                    title="WELCOME TO"
                        head="CHAT BUDDY"
                        info="Connect with friends and family"
                        smallInfo="Kindly select your friend name and address.."
                        image={images.addfriend}
                        functionName={addFriends}
                    />
                </div>
            )}
        </div>
    )
}
export default Filter;