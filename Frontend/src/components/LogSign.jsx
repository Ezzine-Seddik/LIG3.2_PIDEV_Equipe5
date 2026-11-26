import Style from "../styles/LogSign.module.css";
import Pizza from '../assets/Pizza.png'
import { Link } from "react-router-dom";

function LogSign(props){

    return(
    <div className={Style.login_page}>
      <header className={Style.login_header}>
        <Link to="/" className={Style.login_logo}>
          <img src={Pizza} alt="App logo" />
        </Link>
      </header>
 
      <main className={Style.login_main}>
        <section className={Style.login_card}>
          <h1 className={Style.login_title}>{props.LogIn? "Login" : "Sign Up" }</h1>
 
          <form className={Style.login_form}>
            <div className={Style.login_field}>
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="you@example.com"
              />
            </div>
 
            <div className={Style.login_field}>
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                name="password"
                placeholder="Enter your password"
              />
            </div>
 
            <button type="submit" className={`${Style.btn} ${Style.btn_primary}`}>
              {props.LogIn? "Login" : "Sign Up" }
            </button>
          </form>
 
          <Link to={props.LogIn?"/Signup":"/Login"} className={`${Style.btn} ${Style.btn_secondary}`}>
             {props.LogIn? "Create account" : "Already Have an Account?" }
          </Link>
        </section>
      </main>
    </div>
    )
}

export default LogSign