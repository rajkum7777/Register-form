 import "./form.css"
function Form() {
   {
  const handleSelect = () => {
    const type = document.getElementById("formType").value;

    if (type === "login") {
      document.getElementById("extraFields").style.display = "none";
    } else {
      document.getElementById("extraFields").style.display = "block";
    }
  };

  return (
    <div className="container">
      <div className="box">
        
        {/* Login / Register Selector */}
        <select id="formType" onChange={handleSelect} className="select-box">
          <option value="login">Login</option>
          <option value="register">Register</option>
        </select>

        {/* Form */}
        <form>
          <label>Email</label>
          <input type="email" className="input" placeholder="Enter email" />

          <label>Password</label>
          <input type="password" className="input" placeholder="Enter password" />

          {/* Extra fields for Register */}
          <div id="extraFields" className="extra">
            <label>Phone Number</label>
            <input type="number" className="input" placeholder="Enter number" />

            <label>Address</label>
            <input type="text" className="input" placeholder="Enter address" />
          </div>

          <button className="btn">Submit</button>
        </form>

      </div>
    </div>
  );
}
}


export default Form;
