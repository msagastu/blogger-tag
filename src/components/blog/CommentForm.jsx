/* Create the Comment Form component, with Name, Comment, and a submit button */

// import the useState function to track user 
import { useState, useEffect } from 'react';

// create the function (recieve concat)
function CommentForm({concateComments,loggedIn}) {

    // create a state for fields (name/text)
    const [name, setName] = useState('');
    const [text, setText] = useState('');

    // to catch user and use it
    useEffect(() => {
        if (loggedIn) {
            setName(loggedIn);
        }
    }, [loggedIn]);

    // when the button is clicked, we have to handle the submit button 
    const handleSubmission = (e) => {
        
        // we don't want it to reload, so prevent that 
        e.preventDefault();

        // then if the name and text 
        if (name && text) {

            // we'll send it back to indivpostpoage
            concateComments(name,text);

            // // clear name
            // setName('');

            // clear text
            setText('');
        } else {
            // VALIDATION: Ensure's user does not leave a section blank
            alert("Hey! You need to fill out both sections to add a comment.");
        }
    };
    return (
        <div className="comment-form-container">
            {/* A simpler space */}

            <br />
            
            {/* Add the handler for submission */}
            <form className="comment-form" onSubmit={handleSubmission}>

                <input className="comment-item" type="text" 
                placeholder="Name" value={name}
                readOnly={!!loggedIn}/>

                <textarea className="comment-item" placeholder="Leave us a Comment?" value={text}
                onChange={(e) => setText(e.target.value)}></textarea>

                <br /> 
                <button className="comment-submit"type="submit">Submit</button>

            </form>
        </div>
    );
}

export default CommentForm;