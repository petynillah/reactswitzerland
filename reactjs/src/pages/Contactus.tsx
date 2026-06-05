
import { useForm, ValidationError } from '@formspree/react';


function Contactus(){
 const [state, handleSubmit] = useForm("mnjynyry");
  if (state.succeeded) {
      return <p>Thanks for joining!</p>;
  }

    return(
        <section className="page">
            <div className="formstyl">
<h1>send us any question you might have pertaining Switzerland</h1>

{/*<form action="https://formspree.io/f/mnjynyry" method="post">
    <label>Email: </label>
    <input type="email" id="email"/><br/><br/>
    <label>Questions:</label>
    <textarea>what questions about Switzerland would you like to ask?</textarea>
    <button type="submit" className="button">Submit</button>
</form>*/}

<form onSubmit={handleSubmit}>
      <label htmlFor="email">
        Email Address
      </label>
      <input
        id="email"
        type="email" 
        name="email"
      />
      <ValidationError 
        prefix="Email" 
        field="email"
        errors={state.errors}
      />
      <textarea
        id="message"
        name="message"
      />
      <ValidationError 
        prefix="Message" 
        field="message"
        errors={state.errors}
      />
      <button type="submit" disabled={state.submitting}>
        Submit
      </button>
    </form>

        </div>
        <br/>
<hr/>
<p ><b>questions mostly asked</b></p>
<p><b>Is Switzerland expensive? </b>Yes, it is one of the most expensive countries in the world. Visitors should budget an average of CHF 100-150 per person per day.
<br/><b>Is public transport easy to use? </b>Yes, the Swiss public transit system is famously punctual and connects almost every village. 
<br/><b>Do I need an international driver's license?</b> No, a standard foreign driver's license is sufficient to drive in Switzerland, but if you drive on the motorways, you must purchase an annual highway toll sticker (vignette)
<br/><b>What language do they speak?</b> Switzerland has four official languages: German, French, Italian, and Romansh. English is also widely spoken, especially in tourist areas.
<br/><b>When is the best time to visit?</b> It depends on your goals. June to August is best for summer hiking, while December to March is ideal for skiing.
<br/><b>Do they eat a lot of chocolate?</b> Yes, the Swiss are among the largest consumers of chocolate in the world, eating about 10kg per person annually
</p>
        </section>
    )
}
export default Contactus