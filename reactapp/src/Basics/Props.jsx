/* function Profile(props){
    return (
        <div>
            <h2>{props.name}</h2>
            <p>{props.about}</p>
        </div>
    );
}
function Props(){
    return (
        <div>
            <Profile name="Vaishu" about="Iam VAISHNAVI"/>
            <Profile name="Deva" about="Iam DEVADHARSHINI"/>
        </div>
    );
}
export default Props; */
import React from "react";
function Profile(props){
    return (
        <div>
            <h2>{props.name}</h2>
            <p>{props.username}</p>
            <p>{props.email}</p>
            <h1>About</h1>
            <p>{props.about}</p>
        </div>
    );
}
export default Profile;