import React  , {useState , useEffect }from "react";
import { useRouter } from "next/router";

//INTERNAL IMPORT 
import { CheckIfWalletConnected   , ConnectWallet , connectingWithContract} from "../Utils/apiFeature";

export const ChatAppContext = React.createContext();
export const ChatAppProvider = ({ children }) => {
    // USESTATE
    const [account , setAccount] = useState("");
    const[userName , setUserName] = useState("");
    const [friendLists , setFriendLists] = useState([]);
    const [friendMsg , setFriendMsg] = useState([]);
    const [loading , setLoading] = useState(false);
    const [userLists , setUserLists] = useState([]);
    const [error , setError] = useState("" );

    // CHAT USER
    const [currentUserName , setCurrentUserName] = useState("");
    const [currentUserAddress , setCurrentUserAddress] = useState("");
    
    const router = useRouter();

    // FETCH DATA TIME OF PAGE LOAD
    const fetchData = async () => {
        try{
            setError(""); // Clear any previous errors
            
            // CHECK IF WALLET IS CONNECTED FIRST
            let connectedAccount = await CheckIfWalletConnected();
            if (!connectedAccount) {
                // AUTOMATICALLY TRY TO CONNECT WALLET
                const connectAccount = await ConnectWallet();
                if (!connectAccount) {
                    return setError("Please Install and Connect Your Wallet");
                }
                setAccount(connectAccount);
                connectedAccount = connectAccount;
            } else {
                setAccount(connectedAccount);
            }

            // GET CONTRACT
            const contract = await connectingWithContract();

            // GET USER NAME
            let userName = "";
            try {
                userName = await contract.getUsername(connectedAccount);
                setUserName(userName);
            } catch (error) {
                // User doesn't have an account yet, that's okay
                console.log("User account not created yet");
                setUserName("");
            }

            // GET MY FRIEND LIST and ALL USER LIST only if user has an account
            if (userName) {
                const friendLists = await contract.getMyFriendList();
                setFriendLists(friendLists);

                const userLists = await contract.getAllAppUser();
                setUserLists(userLists);
            }

        }catch (error) { 
            console.error("FetchData Error:", error);
            setError("Please Install and Connect Your Wallet");
        }
    };
    useEffect(() => {
        if (typeof window !== "undefined") {
          window.connectingWithContract = connectingWithContract;
          console.log("✅ window.connectingWithContract defined:", window.connectingWithContract);
          fetchData();
        }
        
    }, []);

    // READ MESSAGE 
    const readMessage = async (friendAddress) => {
        try{
            const contract = await connectingWithContract();
            const read = await contract.readMessage(friendAddress);
            setFriendMsg(read || []); 
            setError(""); // Clear any previous errors
        }catch(error){
            console.log("No messages yet or error reading:", error);
            setFriendMsg([]); // Set empty array instead of error
            // Don't set error - empty messages is normal, not an error
        }
    };

    //CREATE ACCOUNT
    const createAccount = async ({ name , accountAddress }) => {
        try{
            if(!name || !accountAddress) 
                return setError("Name And Account Address is required , cannot be Empty");
            const contract = await connectingWithContract();
            const getCreateUser = await contract.createAccount(name);
            setLoading(true);
            await getCreateUser.wait();
            setLoading(false);
            
            // Refresh data after account creation
            await fetchData();
            window.location.reload();

        }catch(error){
            console.error("CreateAccount Error:", error);
            setError("Error while creating an account Please reload the page");
        }
    };

    // ADD FRIEND 
    const addFriends = async ({ name , accountAddress }) => {
        try{
            // if(!name || !accountAddress) 
            //  return setError("Name And Account Address is required , cannot be Empty");
            const contract = await connectingWithContract();
            const addMyFriend = await contract.addFriend(accountAddress , name);
            setLoading(true);
            await addMyFriend.wait();
            setLoading(false);
            router.push("/");
            window.location.reload();
        }catch(error){
            setError("Error while adding friend , Please reload the page");
        }
    };

    // SEND MESSAGE
    const sendMessage = async ({ msg , address }) => {
        try{
            if(!msg || !address) 
                return setError("Message and Address is required , cannot be Empty");
            const contract = await connectingWithContract();
            const addMessage = await contract.sendMessage(address , msg);
            setLoading(true);
            await addMessage.wait();
            setLoading(false);
            window.location.reload();

        }catch(error){
            setError("Error while sending message , Please reload the page");
        }
    }; 

    // READ INFO
    const readUser = async (userAddress) => {
        try{
            const contract = await connectingWithContract();
            const userName = await contract.getUsername(userAddress);
            setCurrentUserName(userName);
            setCurrentUserAddress(userAddress);
        }catch(error){
            console.error("ReadUser Error:", error);
            setError("Error while fetching user data");
        }
    };


    return(
        <ChatAppContext.Provider value ={{ 
            readMessage , 
            createAccount , 
            addFriends , 
            sendMessage , 
            readUser , 
            ConnectWallet,
            CheckIfWalletConnected,

            account , 
            userName , 
            friendLists , 
            friendMsg , 
            loading , 
            userLists , 
            error , 
            currentUserName , 
            currentUserAddress
        }}>
            {children}
        </ChatAppContext.Provider>
    );
};  
export default ChatAppContext;