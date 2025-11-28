import React from "react";
const FormSection=()=>{
return (
    <section>
        <form>
            <input type="text" placeholder="Your name"></input>
            <input type="email" placeholder="E-mail"></input>
            <input type="password" placeholder="Password"></input>
            <button type="submit">Submit</button>
        </form>
    </section>
)
}
export default FormSection;