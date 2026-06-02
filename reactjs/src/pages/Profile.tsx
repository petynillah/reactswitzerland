

 const user ={
    name:"Jermy Nairetdfgrs",
    imageUrl:'https://react.dev/images/docs/scientists/yXOvdOSs.jpg',
    imageSize:100,
    imgsize:40,
 };

 function Profile(){
    return(
        <>
        <h1>My name is {user.name}</h1>
        <img src={user.imageUrl} 
        alt="React photo" 
        style={{
          width: user.imageSize,
          height: user.imgsize
        }}
        />
        </>
    )
 }

 export default Profile;