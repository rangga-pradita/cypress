import { useState } from "react";

export default function LoginForm(){
    const [userList, setUserList] = useState([]);
    const [userForm, setUserForm] = useState({
        name: "",
        email: "",
        phone: ""
    });

    const [userId, setUserId] = useState(null);
    const [errorMessage, setErrorMessage] = useState(null);

    const fetchUserList = async() => {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const userRes = await response.json();
        setUserList(userRes);
    };
    const postUserList = async() => {
        if(
            userForm.name === "" ||
            userForm.email === "" ||
            userForm.phone === ""
        ) {
            setErrorMessage("Masukan data user!");
            return;
        } else {
        setErrorMessage(null);
        }
        const response = await fetch("https://jsonplaceholder.typicode.com/users", {
        method: "POST",
        headers:{
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: userForm.name,
            email: userForm.email,
            phone: userForm.phone
        })
    });
        const userRes = await response.json();
        setUserId(userRes.id);
    };

    const changeForm = (e, type) => {
        setUserForm({
            ...userForm,
            [type]: e.target.value
        });
    };

    return(
        <div className="login-form">
            <h1>Hello Jayjay Cypress Student</h1>

            <div>
                <label>Nama</label>
                <input
                    name= "name"
                    className="name-input"
                    placeholder="TOlong masukkan nama"
                    value={userForm.name}
                    onChange={(e) => changeForm(e, "name")}/>
            </div>

            <div>
                <label>Email</label>
                <input
                    name="email"
                    className="email-input"
                    placeholder="Tolong masukkan email"
                    value={userForm.email}
                    onChange={(e) => changeForm(e, "email")}/>
            </div>

            <div>
                <label>Telepon</label>
                <input
                    name="phone"
                    className="phone-input"
                    placeholder="TOlong masukkan telepon"
                    value={userForm.phone}
                    onChange={(e) => changeForm(e, "phone")}/>
            </div>

            <br/>

            <button className="post-user-button" onClick={postUserList}>
                Buat User
            </button>

            <br/><br/>

            {userId && (
                <div className="success-response">
                    Berhasil membuat user!
                </div>
            )}
            {errorMessage && (
                <div className="fail-response" style={{ color:"red" }}>
                    {errorMessage}
                </div>
            )}

            <br/><br/>

            <button className="fetch-user-button" onClick={fetchUserList}>
                Ambil User
            </button>

            {userList.length > 0 &&
                userList.map((user) => (
                    <div key={user.id} className="user-item">
                        <hr/>
                        <div className="user-name">{user.name}</div>
                        <div className="user-email">{user.email}</div>
                        <div className="user-phone">{user.phone}</div>
                    </div>
                ))}
        </div>
    );
}