import React  , {useState  , useContext}from "react";
import Image from "next/image";

// INTERNAL IMPORT
import Style from "./Model.module.css";
import images from "../../assets";
import { ChatAppContext } from "../../Context/ChatAppContext";
import { Loader } from "../../Components/index";
const Model = ({openBox , title , address , head , info , smallInfo , image , functionName}) => {
    //USE STATE
    const [name , setName] = useState("");
    const [accountAddress , setAccountAddress] = useState("");
    const {loading} = useContext(ChatAppContext);
    return (
        <div className={Style.Model}>
            <div className={Style.Model_box}>
                <div className={Style.Model_box_left}>
                    <Image src={image} alt="buddy" width={700} height={700} style={{ width: "auto", height: "auto" }}/>
                </div>
                <div className={Style.Model_box_right}>
                    <h1>
                        {title}<span>{head}</span>
                    </h1>
                    <p>{info}</p>
                    <small>{smallInfo}</small>


                    {
                        loading ==  true ? (
                            <Loader/>
                        ) : (
                            <div className={Style.Model_box_right_name}>
                        <div className={Style.Model_box_right_name_info}>
                            <Image src={images.user} alt="user" width={30} height={30} style={{ width: "auto", height: "auto" }}/>
                            <input type='text'placeholder="your name" onChange={(e)=> setName(e.target.value)}/>
                        </div>
                        <div className={Style.Model_box_right_name_info}>
                            <Image src={images.account} alt="user" width={30} height={30} style={{ width: "auto", height: "auto" }}/>
                            <input type='text'placeholder={address || "Enter address"} onChange={(e)=> setAccountAddress(e.target.value)}/>
                        </div>
                        <div className={Style.Model_box_right_name_btn}>
                            <button onClick={()=> functionName && typeof functionName === 'function' ? functionName({name, accountAddress: address || accountAddress}) : console.error('functionName is not a function')}>
                                {""}
                                <Image src={images.send} alt="send"  width={30} height={30} style={{ width: "auto", height: "auto" }}/>
                                {""}
                                Submit
                            </button>
                             <button onClick={()=> openBox(false)}>
                                {""}
                                <Image src={images.close} alt="close"  width={30} height={30} style={{ width: "auto", height: "auto" }} />
                                {""}
                                Cancle     
                            </button>
                        </div>
                    </div>
                        )
                    }
                    
                </div>
            </div>
        </div>
    )
};
export default Model;