import { favorites, watchlist } from "./script.js";
// import { watchlist } from "./script.js";
import { watched } from "./script.js";


const info = JSON.parse(localStorage.getItem("tvinfo"));
const topimg = document.getElementById("topimg");
topimg.src="https://image.tmdb.org/t/p/w500"+info.backdrop_path;
const bottomimg = document.getElementById("bottomimg");
bottomimg.src = "https://image.tmdb.org/t/p/w500"+info.poster_path;
const showname = document.getElementById("name");
showname.innerHTML= info.name || info.title;
const trailer = document.getElementById("trailer");
trailer.href = "https://www.youtube.com/results?search_query="+info.name+"+official+trailer"
const overview = document.getElementById("overview");
overview.innerHTML= "Overview: "+info.overview;
const released_date = document.getElementById("released-date");
released_date.innerHTML =info.first_air_date || info.released_date;
const vote_average = document.getElementById("vote_average");
vote_average.innerHTML = info.vote_average;



if (info.genre_ids.includes(28)){
    const gen = document.createElement("p");
    gen.innerHTML="Action";
    gen.classList.add("genre");
    document.getElementById("gendiv").appendChild(gen);
}
if (info.genre_ids.includes(53)){
    const gen = document.createElement("p");
    gen.innerHTML="Thriller";
    gen.classList.add("genre");
    document.getElementById("gendiv").appendChild(gen);
}
if (info.genre_ids.includes(10770)){
    const gen = document.createElement("p");
    gen.innerHTML="TV-Film";
    gen.classList.add("genre");
    document.getElementById("gendiv").appendChild(gen);
}
if (info.genre_ids.includes(878)){
    const gen = document.createElement("p");
    gen.innerHTML="Science fiction";
    gen.classList.add("genre");
    document.getElementById("gendiv").appendChild(gen);
}
if (info.genre_ids.includes(9648)){
    const gen = document.createElement("p");
    gen.innerHTML="Mystery";
    gen.classList.add("genre");
    document.getElementById("gendiv").appendChild(gen);
}
if (info.genre_ids.includes(36)){
    const gen = document.createElement("p");
    gen.innerHTML="History";
    gen.classList.add("genre");
    document.getElementById("gendiv").appendChild(gen);
}
if (info.genre_ids.includes(14)){
    const gen = document.createElement("p");
    gen.innerHTML="Fantasy";
    gen.classList.add("genre");
    document.getElementById("gendiv").appendChild(gen);
}
if (info.genre_ids.includes(18)){
    const gen = document.createElement("p");
    gen.innerHTML="Drama";
    gen.classList.add("genre");
    document.getElementById("gendiv").appendChild(gen);
}
if (info.genre_ids.includes(10751)){
    const gen = document.createElement("p");
    gen.innerHTML="Family";
    gen.classList.add("genre");
    document.getElementById("gendiv").appendChild(gen);
}
if (info.genre_ids.includes(16)){
    const gen = document.createElement("p");
    gen.innerHTML="Animation";
    gen.classList.add("genre");
    document.getElementById("gendiv").appendChild(gen);
}


const atf = document.getElementById("atf");
if (favorites.some(ind=> ind.id === info.id)){
    atf.disabled = true;
    atf.textContent = "Already saved!";
};
atf.addEventListener("click", function(){
    if (!favorites.includes(info)){
        favorites.push(info);
        localStorage.setItem("favorites", JSON.stringify(favorites));
        atf.disabled= true;
        atf.textContent = "Saved!";
    }
});

const atf2 = document.getElementById("atf2");
if (watchlist.some(ind=> ind.id === info.id)){
    atf2.disabled = true;
    atf2.textContent = "Already saved!";
};
atf2.addEventListener("click", function(){
    if (!watchlist.includes(info)){
        watchlist.push(info);
        localStorage.setItem("watchlist", JSON.stringify(watchlist));
        atf2.disabled= true;
        atf2.textContent = "Saved!";
    }
});

const atf3 = document.getElementById("atf3");
if (watched.some(ind=> ind.id === info.id)){
    atf3.disabled = true;
    atf3.textContent = "Already saved!";
};
atf3.addEventListener("click", function(){
    console.log("entered")
    if (!watched.some(show => show.id === info.id)){
        const uwatchlist = watchlist.filter(show => show.id !== info.id)
        localStorage.setItem("watchlist", JSON.stringify(uwatchlist))}
        watched.push(info);
        localStorage.setItem("watched", JSON.stringify(watched));
        atf3.disabled= true;
        atf3.textContent = "Saved!";
    }
);


let seas = {
    fetchseas: function(name){
        fetch("https://api.tvmaze.com/search/shows?q="+name)
        .then((response)=>{
            if (!response.ok){
                alert("Error found");
                return;
            }
            return(response.json());
        })
        .then((data)=>{ console.log(data);
            this.getid(data);
        })
    },
    getid: function(data){
        const id = data[0].show.id;
        console.log(id);
        let epi ={
            fetchepi: function(id){
                fetch("https://api.tvmaze.com/shows/"+id+"/episodes")
                .then((response)=>{
            if (!response.ok){
                alert("Error found");
                return;
            }
            return(response.json());
            })
            .then((data)=>{ console.log(data);
                this.getepi(data);
            })
            },
            getepi: function(data){
                let t=0;
                data.forEach(epi => {
                    const div = document.createElement("div");
                    const img = document.createElement('img');
                    if (epi.image){
                        img.src = data[t].image.medium;
                    }
                    
                    const name = document.createElement("p");
                    const seasepi = document.createElement("p");
                    seasepi.innerHTML = "Season: "+data[t].season +", episode: "+data[t].number;
                    seasepi.classList.add("episeason")
                    name.innerHTML = data[t].name;
                    name.classList.add("epiname");
                    div.appendChild(img);
                    div.appendChild(name);
                    div.appendChild(seasepi);
                    document.getElementById("episodes").appendChild(div);
                    t++
                });
            }
        }
        epi.fetchepi(id);
    }
    
}
seas.fetchseas(info.name);


console.log("saved name:", info.name);
console.log("on screen:", showname.textContent);

setTimeout(() => console.log("1 second later:", showname.textContent), 1000);