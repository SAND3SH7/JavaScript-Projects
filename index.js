


const apiKey = "889644510624ad91b9547a501926cc89";

function getMovies() {
 fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}`)
        .then(response => response.json())
        .then(data => {
            const movieBox = document.querySelector('.js-box');

            let movieBoxHtml = '';

            data.results.forEach(movie => {

                const imageUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

                movieBoxHtml += `
                    <div class="movie-card">
                        <img class="image" src="${imageUrl}" alt="${movie.title}">
                        <span>Title: ${movie.title}</span>
                        <span>Language: ${movie.original_language}</span>
                    </div>
                `;
            });

            movieBox.innerHTML = movieBoxHtml; 
        })
        .catch(error => console.error(error));
}

getMovies();



// const searchInput=document.querySelector('.search');
// searchInput.addEventListener('keydown',async(event)=>{
//     if(event.key==='Enter'){
        
//             const searchText=searchInput.value;
//             const response = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${searchText}`);
//             const data= await response.json();
//              const movieBox = document.querySelector('.js-box');
//              let movieBoxHtml='';

//              data.results.forEach(movie=>{
                
//                 const imageUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

//                 movieBoxHtml += `
//                     <div class="movie-card">
//                         <img class="image" src="${imageUrl}" alt="${movie.title}">
//                         <span>Title: ${movie.title}</span>
//                         <span>Language: ${movie.original_language}</span>
//                     </div>
//                 `;
//              });
            
//        movieBox.innerHTML=movieBoxHtml;

        
//     }
// })


const searchInput=document.querySelector('.search');
searchInput.addEventListener('keydown',(event)=>{
    if(event.key==='Enter'){
        
            const searchText=searchInput.value;
            const response = fetch(`https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${searchText}`)
            .then(response=>response.json())
            .then( data=>{
                 const movieBox = document.querySelector('.js-box');
                 let movieBoxHtml='';

             data.results.forEach(movie=>{
                
                const imageUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

                movieBoxHtml += `
                    <div class="movie-card">
                        <img class="image" src="${imageUrl}" alt="${movie.title}">
                        <span>Title: ${movie.title}</span>
                        <span>Language: ${movie.original_language}</span>
                    </div>
                `;
             });
            
       movieBox.innerHTML=movieBoxHtml;
     })
    }
})



const home=document.querySelector('.logoImage')
home.addEventListener('click',()=>{
  getMovies();
})