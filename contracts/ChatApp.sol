// SPDX-License-Identifier: MIT
pragma solidity >=0.7.0 <0.9.0;

contract ChatApp {

    struct friend {
        address pubkey;
        string name;
    }

    struct user {
        string name;
        friend[] friendList;
    }

    struct message {
        address sender;
        string msg;
        uint256 timestamp;
    }

    struct AllUserStruct {
        string name;
        address accountAddress;
    }

    AllUserStruct[] getAllUsers;
    mapping(address => user) userList;
    mapping(bytes32 => message[]) allMessages;

    // CHECK USER EXIST
    function checkUserExist(address _pubkey) public view returns(bool){
        return bytes(userList[_pubkey].name).length > 0;
    }

    // CREATE ACCOUNT
    function createAccount(string calldata _name) external {
        require(!checkUserExist(msg.sender), "User already exists");
        require(bytes(_name).length > 0, "Username cannot be empty");
        userList[msg.sender].name = _name;
        getAllUsers.push(AllUserStruct(_name, msg.sender));
    }

    // GET USERNAME
    function getUsername(address _pubkey) public view returns(string memory){
        require(checkUserExist(_pubkey), "User does not exist");
        return userList[_pubkey].name;
    }

    // ADD FRIEND
    function addFriend(address _friend_key, string calldata _name) external {
        require(checkUserExist(msg.sender), "Create an account first");
        require(checkUserExist(_friend_key), "User does not exist");
        require(msg.sender != _friend_key, "You cannot add yourself as a friend");
        require(!checkAlreadyFriends(msg.sender, _friend_key), "These users are already friends");

        _addFriend(msg.sender, _friend_key, _name);
        _addFriend(_friend_key, msg.sender, userList[msg.sender].name);
    }

    // CHECK ALREADY FRIENDS
    function checkAlreadyFriends(address _user1, address _user2) internal view returns(bool){
        if (userList[_user1].friendList.length > userList[_user2].friendList.length) {
            address temp = _user1;
            _user1 = _user2;
            _user2 = temp;
        }

        for (uint i = 0; i < userList[_user1].friendList.length; i++) {
            if (userList[_user1].friendList[i].pubkey == _user2) return true;
        }
        return false;
    }

    function _addFriend(address _user1, address _user2, string memory _name) internal {
        friend memory newFriend = friend(_user2, _name);
        userList[_user1].friendList.push(newFriend);
    }

    // GET MY FRIENDS
    function getMyFriendList() external view returns(friend[] memory){
        require(checkUserExist(msg.sender), "Create an account first");
        return userList[msg.sender].friendList;
    }

    // GET CHAT CODE
    function _getChatCode(address _user1, address _user2) internal pure returns(bytes32){
        if (_user1 < _user2) {
            return keccak256(abi.encodePacked(_user1, _user2));
        } else {
            return keccak256(abi.encodePacked(_user2, _user1));
        }
    }

    // SEND MESSAGE
    function sendMessage(address _friend_key, string calldata _msg) external {
        require(checkUserExist(msg.sender), "Create an account first");
        require(checkUserExist(_friend_key), "User does not exist");
        require(checkAlreadyFriends(msg.sender, _friend_key), "You are not friends with this user");
        require(bytes(_msg).length > 0, "Message cannot be empty");

        bytes32 chatCode = _getChatCode(msg.sender, _friend_key);
        message memory newMsg = message(msg.sender, _msg, block.timestamp);
        allMessages[chatCode].push(newMsg);
    }

    // READ MESSAGES
    function readMessage(address _friend_key) external view returns(message[] memory){
        require(checkUserExist(msg.sender), "Create an account first");
        require(checkUserExist(_friend_key), "User does not exist");
        require(checkAlreadyFriends(msg.sender, _friend_key), "You are not friends with this user");

        bytes32 chatCode = _getChatCode(msg.sender, _friend_key);
        return allMessages[chatCode];
    }

    // ALL USERS
    function getAllAppUser() public view returns(AllUserStruct[] memory) {
        return getAllUsers;
    }
}
