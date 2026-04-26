/**
 * INDIVIDUALPOSTPAGE: Here what we're doing is fetching specifc data (API) from the blog post, 
 * in addition to the comments, w/ the addition of adding new comments.
 */

// IMPORTING: Components + Additional Features
import { useState , useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../components/authWrapper/AuthContext';
import { Link } from 'react-router-dom';
import BlogPost from "../components/blog/BlogPost";
import CommentForm from "../components/blog/CommentForm";

function IndividualPostPage() {

    // postId: Retrieve the ID from the url, and then match the path in App.js
    const {postId} = useParams();

    // IndividualPostPage: This checks if there's been a post before visiting the Blog feed, since that 
    // doesn't work in the sense of retreving from the API this message is displayed and prompts the user
    if (!postId || postId === ":postId") {
        return (
            <div className="section-container">
                <h2>There's nothing posted, yet..</h2>
                <p> You should totally visit our <Link 
                className="text-link" to="/posts">
                    Blog Feed</Link> to pick a story to read.</p>            </div>
        )
    }

    // Authentication: Access to see if the user has already logged in?
    const { user: authUser } = useAuth();

    // Storage: Temporary storage for the data which is used later on
    const [post, setPost] = useState(null);
    const [user, setUser] = useState(null);
    const[comments, setComments] = useState([]);   // this starts an empty array [], which grows with every comment. setComments, is the way React allows a change to the array.


    // UseEffects: Will run after the page loads, we're going to fetch the necessary information here
    useEffect(() => {

        // Fetch: We're going to Fetch Post Content Data
        fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
            .then(response => response.json())
            .then(postData => {
               
                setPost(postData); // -- TESTING LOADING INDICATOR --------------------->

                // Fetch: We're going to Fetch the User Data
                return fetch(`https://jsonplaceholder.typicode.com/users/${postData.userId}`);
            })
                .then(response => response.json())
                .then(userData => setUser(userData))
                .catch(error => console.error('Error fetching:', error));

        // Fetch: We're going to Fetch all Comment Data
        fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
            .then(response => response.json())
            .then(commentData => setComments(commentData))
            .catch(error => console.error("Error fetching:", error ));
        
    }, [postId]);


    /**
     * Adding Comments: We're handling submission, a new comment is then updated into 
     * the webpage and updates accordingly.
     */

    // Alert: Ensures user's fill out both fields before hitting submit.
    const addingComments = (name, text) => {

        const newCommentData = {
            postId: postId,
            name: name, 
            body: text, 
            email: "guest-profile@gmail.com"

        };

        // Request: When we want to save a new comment, fetching data
        fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`, {
            method: 'POST',
            body: JSON.stringify(newCommentData),
            headers: {
                'Content-type' : 'application/json; charset=UTF-8',
            },
        })

        .then((response) => response.json())
        .then((data) => {

            // (...): Takes old comments, adding the new comments at the end of the list
            setComments([...comments,data]);
        })

        .catch((error) => console.error("Error: ", error));
    };

    // Bonus Feature: Loading State Indicator can be tested from above with a comment
    if ( !post || !user ) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p className="loading-text">Sorry, our server is out for coffee.....☕︎</p>
            </div>
        )
    }
      

    return(
        <div className="blog-post-container">

            <h1> Individual Blog Postings</h1>

            <hr/>
            {/* Using BlogPost content - static */}
            <BlogPost
                title={post.title}
                author={`${user.name} (${user.email})`}
                date="April || 2026"
                content={post.body}
            />

            <hr />

            <div className="comments-section">
            {/* Using Comments content */}
            <h3>Upload a comment here??</h3>

            <hr />

            {/* We want to pass the current state to the list, if empty show a message */}
            {comments.length === 0 ? (

                <p className="comment-flag">Oh! Boo! There's not a single comment yet. Want to be the first?</p>

            ) : (

                // .map() loop -- possibly the most complex logic I needed help implementing but makes sense in theory more then in the code

                <div className="commenter-list">
                    {comments.map((item,index) => (
                        <div key={index}>
                            <p><strong>Name: </strong> {item.name} </p>

                            {/** Adding this strictly for me because it helps */}
                            <p><strong>Email: </strong>{item.email}</p>

                            <p><strong>Comment: </strong>{item.body || item.text}</p>
                            <hr/>
                        </div>
                    ))}
                </div>
            )}

            {/* Adding in the Comments Form*/} {/* passing function to form */}
            {/* passes the function as a prop, pass addingComments into Comment <form action="" className=""></form> */}
            {/* <CommentForm concateComments={addingComments}/>  */}

            {/*  Conditional Rendering */}
            { authUser ? (
                <CommentForm concateComments={addingComments} loggedIn={authUser.username} />
            ) : (
                <div>
                    <p> You have to be logged in in order to leave a comment!! </p>
                    <Link className="text-link"to="/login">Click here pls to login! </Link>
                </div>
            )}
            </div>

        </div>
    );
}

export default IndividualPostPage;