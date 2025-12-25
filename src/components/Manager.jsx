import React, { useEffect, useReducer } from 'react'
import { useRef, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';


const Manager = () => {
    const ref = useRef()
    const passRef = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passArray, setPassArray] = useState([])

    const getPass = async () => {

        let req = await fetch("http://localhost:3000/")
        let passwords = await req.json()
        // let passArray;
        setPassArray(passwords)
        console.log(passwords)

    }

    useEffect(() => {
        getPass()
    }, [])


    // func to show the password
    const showPass = () => {
        passRef.current.type = "text"
        if (ref.current.src.includes("icons/hide.png")) {
            ref.current.src = "icons/view.png"
            passRef.current.type = "password"
        }
        else {
            ref.current.src = "icons/hide.png"
            // passRef.current.type = "password"
        }
    }

    // func to save the password
    const savePass = async () => {
        if (!form.site || !form.username || !form.password) {
            alert("All fields are required")
            return
        }

        const exists = passArray.some(
            (e) => {
                return (e.site === form.site &&
                    e.username === form.username &&
                    e.password === form.password)
            }
        )
        await fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: form.id }) })

        if (exists) {
            alert("This URL, username and password combo already exist.")
            return
        }

        const updatedArray = [...passArray, { ...form, id: uuidv4() }]
        // setPassArray([...passArray , form])
        setPassArray(updatedArray)
        // localStorage.setItem("passwords", JSON.stringify(updatedArray))
        await fetch("http://localhost:3000/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, id: uuidv4() }) })
        console.log(updatedArray)
        setform({ site: "", username: "", password: "" });
        toast('Password saved!', {
            position: "top-right",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            // transition: Bounce,
        });
    }

    // To delete a particular password
    const deletePass = async (id) => {
        // console.log("delete ho ja")
        let c = confirm("Do you really want to delete this password?")
        if (c) {
            setPassArray(passArray.filter(item => item.id !== id))
            let res = await fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) })

            toast('Password deleted!', {
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                // transition: Bounce,
            });
        }
    }

    // To edit a particular password
    const editPass = (id) => {
        setform({ ...passArray.filter(i => i.id === id)[0], id: id })
        setPassArray(passArray.filter(item => item.id !== id))
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })

    }

    // Clear all the passwords
    const clearPasswords = () => {
        // Clear state
        setPassArray([]);

        // Clear localStorage
        localStorage.removeItem("passwords");

        console.log("All saved passwords cleared.");
    };

    // Copy button
    const copyText = (text) => {
        toast('Copied to clipboard!', {
            position: "top-right",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            // transition: Bounce,
        });
        navigator.clipboard.writeText(text)

    }
    
    const usernameRef = useRef()
    // const passwordRef = useRef()

    const handleKeyDown = (event) => {
        // Check if the pressed key is 'Enter'
        if (event.key === 'Enter') {
            if(event.target.id === "site"){
                // console.log("change to username")
                usernameRef.current.focus()
            }
            else if(event.target.id === "username"){
                passRef.current.focus()
            }
            else {

                savePass();
            }
        }
    }
        return (
            <>
                <ToastContainer
                    position="top-right"
                    autoClose={5000}
                    hideProgressBar={false}
                    newestOnTop={false}
                    closeOnClick={false}
                    rtl={false}
                    pauseOnFocusLoss
                    draggable
                    pauseOnHover
                    theme="light"
                // transition={Bounce}
                />
                <div className="absolute inset-0 -z-10 h-full w-full bg-green-50 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"><div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-fuchsia-400 opacity-20 blur-[100px]"></div></div>

                <div className='md:mycontainer md:py-5 md:px-15 md:mx-25 py-2 min-h-[89vh]'>
                    <h1 className='text-4xl font-bold text-center'>
                        <span className='text-green-500'>&lt; Pass</span>
                        <span> the</span>
                        <span className='text-green-500'> Secret&gt;</span>
                    </h1>
                    <p className='text-green-900 text-[12px] text-center md:block hidden'>Wanna share some Secret? Ofcourse you look bitchless so we're not gonna ask about your girlfriend, but you can share your passwords with us.</p>

                    <div className="text-black flex flex-col p-4 gap-8 items-center">
                        <input onKeyDown={handleKeyDown} value={form.site} onChange={handleChange} placeholder='Enter website URL' className='rounded-full border border-green-500 w-full px-4 py-1' type="text" name="site" id="site"  />

                        <div className="flex md:flex-row flex-col w-full justify-between gap-8">
                            <input onKeyDown={handleKeyDown} value={form.username} onChange={handleChange} placeholder='Enter Username' className='rounded-full border border-green-500 w-full px-4 py-1' type="text" name="username" id="username" ref={usernameRef} />

                            <div className="relative">

                                <input onKeyDown={handleKeyDown} value={form.password} onChange={handleChange} placeholder='Enter Password' className='rounded-full border border-green-500 w-full px-4 py-1' type="password" ref={passRef} name="password" id="password" />

                                <span onClick={showPass} className='absolute right-0 top-1 self-center cursor-pointer '>
                                    <img ref={ref} className='p-1 mx-1' width={27} src="icons/view.png" alt="" />
                                </span>
                            </div>

                        </div>
                        <div className="flex gap-6">

                            <button onClick={savePass} className='text-sm flex justify-center items-center bg-green-500 md:hover:bg-green-400 rounded-full px-3 w-fit h-10 border-2 border-green-900'>
                                <lord-icon
                                    src="https://cdn.lordicon.com/efxgwrkc.json"
                                    trigger="hover"
                                    style={{ "width": "22px", "height": "22px" }}>
                                </lord-icon>
                                Save Password</button>
                            <button onClick={clearPasswords} className='text-sm flex justify-center items-center bg-green-500 md:hover:bg-green-400 rounded-full px-2 w-fit h-10 border-2 border-green-900'>
                                <lord-icon
                                    src="https://cdn.lordicon.com/xyfswyxf.json"
                                    trigger="hover"
                                    style={{ "width": "22px", "height": "22px" }}>
                                </lord-icon>
                                Clear Passwords</button>
                        </div>
                        <div className="passwords w-full">
                            <h2 className='font-bold pb-3 text-xl ml-1'>Your Passwords</h2>
                            {passArray.length === 0 && <div>No passwords to show</div>}
                            {passArray.length != 0 &&

                                <table className="table-auto w-full rounded-md overflow-hidden mb-10">
                                    <thead className=' bg-green-800 text-white'>
                                        <tr>
                                            <th className='py-2'>Site</th>
                                            <th className='py-2'>Username</th>
                                            <th className='py-2'>Password</th>
                                            <th className='py-2'>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className='bg-green-100'>
                                        {passArray.map((item, index) => {
                                            return <tr key={index}>
                                                <td className='py-1 border border-white text-center w-2/5'>
                                                    <div className="flex items-center justify-center gap-1" onClick={() => { copyText(item.site) }}>
                                                        <a href={item.site} target='_blank'>{item.site}</a>
                                                        <div className='cursor-pointer'>
                                                            <img width={15} src="/icons/copy (1).png" alt="" />
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className='py-1 border border-white text-center'>
                                                    <div className="flex items-center justify-center gap-1" onClick={() => { copyText(item.username) }}>
                                                        {item.username}
                                                        <div className='cursor-pointer'>
                                                            <img width={15} src="/icons/copy (1).png" alt="" />
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className='py-1 border border-white text-center'>
                                                    <div className="flex items-center justify-center gap-1" onClick={() => { copyText(item.password) }}>
                                                        {"*".repeat(item.password.length)}
                                                        <div className='cursor-pointer'>
                                                            <img width={15} src="/icons/copy (1).png" alt="" />
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className='py-1 border border-white text-center self-center'>
                                                    <div className='flex items-center justify-center pt-1'>
                                                        <span className='cursor-pointer mx-1' onClick={() => { editPass(item.id) }}><lord-icon
                                                            src="https://cdn.lordicon.com/exymduqj.json"
                                                            trigger="hover"
                                                            style={{ "width": "20px", "height": "20px" }}>
                                                        </lord-icon></span>
                                                        <span className='cursor-pointer mx-1' onClick={() => { deletePass(item.id) }}>
                                                            <lord-icon

                                                                src="https://cdn.lordicon.com/xyfswyxf.json"
                                                                trigger="hover"
                                                                style={{ "width": "20px", "height": "20px" }}>
                                                            </lord-icon>
                                                        </span>
                                                    </div>
                                                </td>
                                            </tr>
                                        })}
                                    </tbody>
                                </table>}
                        </div>
                    </div>
                </div>


            </>
        )
    }

    export default Manager
