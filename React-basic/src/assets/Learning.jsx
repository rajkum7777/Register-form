function Learning(){
    const handleSet= ()=>{
         const type= document.getElementById("formType").value

         
    if (type === "login") {
      document.getElementById("extraFields").style.display = "none";
    } else {
      document.getElementById("extraFields").style.display = "block";
    }
    }


    return(
        <div class ="min-h-screen flex item-center justify-center bg-green-300">
            <div class=" h-100 m-40 p-8 bg-pink-200 shadow-lg rounded-xl w-80">

<select id="formType" onChange={handleSet} className="select-box">
          <option value="login">Login</option>
          <option value="register">Register</option>
        </select>

                 <input type="text"
                     placeholder="email" 
                     class="w-full p-2 border rounded mb-3"/>

                     <input type="Password"
                     placeholder="Password"
                     class="w-full p-2 border rounded mb-4"
                      />


                     
          <div id="extraFields" className="extra">
                     <input type="text"          
                     placeholder="phone-number" 
                     class="w-full p-2 border rounded mb-3"/>


                      <input type="text"          
                     placeholder="Address" 
                     class="w-full p-2 border rounded mb-3"/>

                        </div>

                      <button class= "  w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer">submit</button>
                    

                     
            </div>
        </div>
    )

}  
export default Learning;