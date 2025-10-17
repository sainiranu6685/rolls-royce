import React from 'react'
import "./Contact.css";

const Contact = () => {
 const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "742a2ca9-1ded-40d5-a0e4-25e06d294764");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

    
  return (
    <div  className='contact'>
        <div className="contact-col">
            <h3>Send us a messsege</h3>

            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet laborum vel quo earum quis dolores suscipit quos dicta, sed enim maiores? Laborum, cumque fuga perferendis sed consequatur modi accusantium. Deleniti?</p>
            <ul>
                <li>Contact:saini.com</li>
                <li>+91 6367159140</li>
                <li>Charna ki badya  <br />BASSI,JAIPUR</li>
            </ul>

        </div>
        <div className="contact-col">
            <form action="" onSubmit={onSubmit}>
                <label htmlFor="">Your  name</label>
                <input type="text" name='name' placeholder='Enter your   name' required />
                <label htmlFor="">Phone Number</label>
                <input type="tel" name='phone'placeholder='Enter Your mobile  number' />
                <label htmlFor="">Write your message here</label>
                <textarea name="message" id="" rows="6" placeholder='Enter your  message'  required></textarea>
                <button type='sumbit'  className='btn dark-btn'>Sumbit Now</button>

            </form>
            <span>{result}</span>


        </div>
      
    </div>
  )
}

export default Contact
