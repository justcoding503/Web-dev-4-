const div = document.querySelector(".d1")

let movies ={
    apikey: "d1e7a3e48efe4b7ce06169bf67278547",
    fetchmovie: function(){
        fetch(
            "https://api.themoviedb.org/3/movie/popular?api_key="+ this.apikey
        )
        .then((response)=>{
            if (!response.ok){
                alert("Error found");
                return;
            }
            return(response.json());
        })
        .then((data)=>{console.log(data);
            this.filldivs(data)
        })
    },
    filldivs: function(data){
        
        let backpaths = [];
        for (let i=0; i<20; i++){
            const {backdrop_path}=data.results[i];
            backpaths.push(backdrop_path);
        }
        
        if (document.getElementById("section1")){
            let i=0;
            backpaths.forEach(backdrop=>{
                const div = document.createElement("div");
                div.classList.add("d");
                div.dataset.index=String(i);
                const moviebdp = document.createElement("img");
                moviebdp.src="https://image.tmdb.org/t/p/w500"+backdrop;
                moviebdp.classList.add("image");
                const names = document.createElement("p");
                names.innerHTML = data.results[i].title;
                names.classList.add("names");
                div.appendChild(moviebdp);
                div.appendChild(names);
                document.getElementById("section1").appendChild(div);
                i++;
        })};
        const div = document.querySelectorAll(".d")
        div.forEach(div=>{
            div.addEventListener("click", function(){
                const info =data.results[div.dataset.index];
                console.log(div.dataset.index);                
                localStorage.setItem("mvinfo", JSON.stringify(info));

                window.location.href="movie.html";
            })
        })

    }
    
}
movies.fetchmovie();


let tvshows ={
    apikey: "d1e7a3e48efe4b7ce06169bf67278547",
    fetchtvshow: function(){
        fetch(
            "https://api.themoviedb.org/3/tv/top_rated?api_key="+ this.apikey
        )
        .then((response)=>{
            if (!response.ok){
                alert("Error found");
                return;
            }
            return(response.json());
        })
        .then((data)=>{ console.log(data);
            this.filldivs(data)
        })
    },
    filldivs: function(data){
        
        let backpaths = [];
        for (let i=0; i<20; i++){
            const {backdrop_path}=data.results[i];
            backpaths.push(backdrop_path);
        }
        if (document.getElementById("section2")){
            let i=0;
            backpaths.forEach(backdrop=>{
                const div = document.createElement("div");
                div.classList.add("d2");
                div.dataset.index= String(i);
                div.dataset.type= "tvshow";
                const tvshowbdp = document.createElement("img");
                tvshowbdp.src="https://image.tmdb.org/t/p/w500"+backdrop;
                tvshowbdp.classList.add("image");
                const names = document.createElement("p");
                names.innerHTML = data.results[i].name;
                names.classList.add("names");
                div.appendChild(tvshowbdp);
                div.appendChild(names);
                document.getElementById("section2").appendChild(div);
                i++;
        })}
        const div = document.querySelectorAll(".d2")
        div.forEach(div=>{
            div.addEventListener("click", function(){
                const info =data.results[div.dataset.index];
                localStorage.setItem("tvinfo", JSON.stringify(info))

                window.location.href="tvshow.html";
                
            })
        })
        

    }
    
};

tvshows.fetchtvshow();

const favorites = JSON.parse(localStorage.getItem("favorites"))|| [];
export {favorites};

if (document.getElementById("section2")){
if (favorites.length>0){
    const empty = document.getElementById("empty");
    console.log(empty);
    empty.remove();
    let h=0
    favorites.forEach(fav=>{
        const {backdrop_path}=favorites[h];
        console.log(backdrop_path);
        const div = document.createElement("div");
        div.classList.add("favdiv")
        const image = document.createElement("img");
        image.classList.add("favimg");
        image.src = "https://image.tmdb.org/t/p/w500"+backdrop_path;
        const names = document.createElement("p");
        const info = fav;
        if (fav.name===undefined){
            names.innerHTML = fav.title;           
        }
        else{
            names.innerHTML = fav.name;
        }

        div.addEventListener("click", function(){
            if (fav.name===undefined){
            localStorage.setItem("mvinfo", JSON.stringify(info));
            window.location.href="movie.html";          
            }
            else{
                localStorage.setItem("tvinfo", JSON.stringify(info));
                window.location.href="tvshow.html";
            }
        })
        
        console.log(favorites[h].name);
        names.classList.add("names");
        div.appendChild(image);
        div.appendChild(names);
        document.getElementById("section4").appendChild(div);
        h++;

    })
}
}
console.log(favorites)


const watchlist = JSON.parse(localStorage.getItem("watchlist"))|| [];
export {watchlist};

if (document.querySelector("#section3")){
if (watchlist.length>0){
    const empty2 = document.getElementById("empty2");
    console.log(empty2);
    empty2.remove();
    let j=0
    watchlist.forEach(wat=>{
        const {backdrop_path}=watchlist[j];
        console.log(backdrop_path);
        const div = document.createElement("div");
        div.classList.add("favdiv")
        const image = document.createElement("img");
        image.classList.add("favimg");
        image.src = "https://image.tmdb.org/t/p/w500"+backdrop_path;
        const names = document.createElement("p");
        
        if (wat.name===undefined){
            names.innerHTML = wat.title;
        }
        else{
            names.innerHTML = wat.name;
        }

        const info = wat;

        div.addEventListener("click", function(){
            if (wat.name===undefined){
            localStorage.setItem("mvinfo", JSON.stringify(info));
            window.location.href="movie.html";          
            }
            else{
                localStorage.setItem("tvinfo", JSON.stringify(info));
                window.location.href="tvshow.html";
            }
        })
        
        names.classList.add("names");
        div.appendChild(image);
        div.appendChild(names);
        document.getElementById("section3").appendChild(div);
        j++;

    })
}
}
if (document.getElementById("cwatch")){
    if (watchlist.length>0){
        watchlist.forEach(cwatch=>{
            const div = document.createElement("div");
            div.classList.add("cwatchdiv");
            const img = document.createElement("img");
            img.src = "https://image.tmdb.org/t/p/w500"+cwatch.backdrop_path;
            img.classList.add("cwatchimg");
            const names = document.createElement("p");
            names.classList.add("cwatchname");
            if (cwatch.name===undefined){
                names.innerHTML = cwatch.title;
            }
            else if (cwatch.title===undefined){
                names.innerHTML = cwatch.name;
            }
            div.appendChild(img);
            div.appendChild(names);
            document.getElementById("cwatch").appendChild(div);

            div.addEventListener("click", function(){
                const info = cwatch
                if (cwatch.name === names.innerHTML){
                    localStorage.setItem("tvinfo", JSON.stringify(info));
                    window.location.href = "tvshow.html"
                }
                else if (cwatch.title === names.innerHTML){
                    localStorage.setItem("mvinfo", JSON.stringify(info));
                    window.location.href = "movie.html";
                }
            })
        })
    }
}

if (document.getElementById("pst")){
let y=0
favorites.forEach(favr=>{
    const {poster_path}=favorites[y];
    const div = document.createElement("div");
        div.classList.add("favdivp")
        div.dataset.index=String(y);
        const image = document.createElement("img");
        image.classList.add("favimgp");
        image.src = "https://image.tmdb.org/t/p/w500"+poster_path;
        div.appendChild(image);
        console.log(document.getElementById("pst"))
        document.getElementById("pst").appendChild(div);
        y++;
})}


if (document.getElementById("pst2")){
let k=0
watchlist.forEach(watch=>{
    const {poster_path}=watchlist[k];
    const div = document.createElement("div");
        div.classList.add("watdivp")
        div.dataset.index=String(k);
        const image = document.createElement("img");
        image.classList.add("watimgp");
        image.src = "https://image.tmdb.org/t/p/w500"+poster_path;
        div.appendChild(image);
        console.log(document.getElementById("pst2"))
        document.getElementById("pst2").appendChild(div);
        k++;
})}

const watched = JSON.parse(localStorage.getItem("watched"))|| [];
export {watched};
if (document.getElementById("pst3")){
let w=0
watched.forEach(watch=>{
    const {poster_path}=watch;
    const div = document.createElement("div");
        div.classList.add("watdiv")
        div.dataset.index=String(w);
        const image = document.createElement("img");
        image.classList.add("watimgp");
        image.src = "https://image.tmdb.org/t/p/w500"+poster_path;
        const names = document.createElement("p");
        
        
        console.log(names);
        names.classList.add("names");
        div.appendChild(image);
        div.appendChild(names);
        console.log(document.getElementById("pst3"))
        document.getElementById("pst3").appendChild(div);
        w++;
})}


const miframe = document.getElementById("miframe");
const oriframe = document.getElementById("oriframe");


const favdivps = document.querySelectorAll(".favdivp");
favdivps.forEach(favdiv=>{
    favdiv.addEventListener("click", function(){
        const info = favorites[favdiv.dataset.index];
        localStorage.setItem("mvinfo", JSON.stringify(info));
        if (window.self === window.top){
        window.location.href="split.html";}
        if (window.self !== "split.html"){
       window.parent.miframe.src = "movie.html";}
       
    })
})


console.log(miframe)
favdivps.forEach(favdiv=>{
    favdiv.addEventListener("click", function(){
        const info = favorites[favdiv.dataset.index];
        localStorage.setItem("tvinfo", JSON.stringify(info));
        if (window.self === window.top){
        window.location.href="split.html";}
        if (window.self !== window.top){
            window.parent.miframe.src = "tvshow.html";
        }
    })
})

const watdivps = document.querySelectorAll(".watdivp");
watdivps.forEach(watdiv=>{
    watdiv.addEventListener("click", function(){
        const info = watchlist[watdiv.dataset.index];
        localStorage.setItem("mvinfo", JSON.stringify(info));
        if (window.self === window.top){
        window.location.href="split2.html";}
    })
})

console.log(miframe)
watdivps.forEach(watdiv=>{
    watdiv.addEventListener("click", function(){
        const info = watchlist[watdiv.dataset.index];
        localStorage.setItem("tvinfo", JSON.stringify(info));
        miframe.src = "tvshow.html";
        window.location.href="split2.html";
    })
})
const watdivp = document.querySelectorAll(".watdiv");
watdivp.forEach(watdiv=>{
    watdiv.addEventListener("click", function(){
        const info = watched[watdiv.dataset.index];
        localStorage.setItem("mvinfo", JSON.stringify(info));
        if (window.self === window.top){
        window.location.href="split3.html";}
    })
})

console.log(miframe)
watdivp.forEach(watdiv=>{
    watdiv.addEventListener("click", function(){
        const info = watched[watdiv.dataset.index];
        localStorage.setItem("tvinfo", JSON.stringify(info));
        miframe.src = "tvshow.html";
        window.location.href="split3.html";
    })
})


if (document.querySelector("#section5")){
if (watched.length>0){
    const empty3 = document.getElementById("empty3");
    console.log(empty3);
    empty3.remove();
    let f=0
    watched.forEach(wat=>{
        const {backdrop_path}=watched[f];
        console.log(backdrop_path);
        const div = document.createElement("div");
        div.classList.add("favdiv")
        const image = document.createElement("img");
        image.classList.add("favimg");
        image.src = "https://image.tmdb.org/t/p/w500"+backdrop_path;
        const names = document.createElement("p");
        names.classList.add("names");
        if (wat.name===undefined){
            names.innerHTML = wat.title;
        }
        else{
            names.innerHTML = wat.name;
        }

        const info = wat;

        div.addEventListener("click", function(){
            console.log("clicked!");
            if (wat.name===undefined){
            localStorage.setItem("mvinfo", JSON.stringify(info));
            window.location.href="movie.html";          
            }
            else{
                localStorage.setItem("tvinfo", JSON.stringify(info));
                window.location.href="tvshow.html";
            }
        })
        div.appendChild(image);
        div.appendChild(names);
        document.getElementById("section5").appendChild(div);
        f++;

    })
}
}



if (document.querySelector("#form")){
document.getElementById("form").addEventListener("submit", function(e){
    e.preventDefault();
    const input = document.getElementById("search").value;
    if (input === undefined){
        const input = document.querySelector("form-control").value;
    }
    let search ={
        apikey: "d1e7a3e48efe4b7ce06169bf67278547",
        fetchsearch: function(input){
            fetch("https://api.themoviedb.org/3/search/multi?query="+input+"&api_key="+this.apikey)
            .then((response)=>{
            if (!response.ok){
                alert("Error found");
                return;
            }
            return(response.json());
        })
        .then((data)=>{console.log(data)
            this.displaysearch(data)
        })
        },
        displaysearch: function(data){
            const topsearch = data.results;
            console.log(topsearch);
            localStorage.setItem("topsearch", JSON.stringify(topsearch));
            window.location.href = "search.html";
        }

    }
    search.fetchsearch(input);
})}
if (document.getElementById("topresults")){
let z=0;
const topres =JSON.parse(localStorage.getItem("topsearch"));
topres.forEach(search=>{
    const div = document.createElement("div");
    div.dataset.index = String(z);
    console.log(div.dataset);
    const img = document.createElement("img");
    div.classList.add("searchres");
    img.classList.add("searchresimg")
    img.src = "https://image.tmdb.org/t/p/w500"+ search.poster_path;
    div.appendChild(img);
    document.getElementById("topresults").appendChild(div);
    z++;
})

const searchres = document.querySelectorAll(".searchres");
searchres.forEach(res=>{
    res.addEventListener("click", function(){
        const info = topres[res.dataset.index];
        console.log(info);
        

        if (info.media_type==="tv"){
            localStorage.setItem("tvinfo", JSON.stringify(info));
            window.location.href = "tvshow.html";
        }
        else if (info.media_type==="movie"){
            localStorage.setItem("mvinfo", JSON.stringify(info));
            window.location.href = "movie.html";
        }
    })
})
}


if (document.getElementById("carousel")){
    let trending = {
        apikey: "d1e7a3e48efe4b7ce06169bf67278547",
        fetchtrending: function(){
            fetch("https://api.themoviedb.org/3/trending/all/day?api_key="+this.apikey)
            .then((response)=>{
                if (!response.ok){
                    alert("Error found");
                    return;
                }
                return(response.json());
            })
            .then((data)=>{console.log(data);  
                this.displaytrending(data)
            })
        },
        displaytrending: function(data){
            let trenarr = [];
            for (let i=0; i<18; i++){
                trenarr.push(data.results[i].poster_path);
            }
            trenarr.forEach(trend=>{
                const div = document.createElement("div");
                div.classList.add("trenddiv");
                const img = document.createElement("img");
                img.src = "https://image.tmdb.org/t/p/w500"+trend;
                img.classList.add("trendimg");
                div.appendChild(img);
                document.getElementById("carousel").appendChild(div);
            })
            console.log(trenarr);
        }
}
trending.fetchtrending();
}
if (document.getElementById("top_rated")){
    let toprated = {
        apikey: "d1e7a3e48efe4b7ce06169bf67278547",
        fetchtoprated: function(){
            fetch("https://api.themoviedb.org/3/movie/top_rated?api_key="+this.apikey)
            .then((response)=>{
                if (!response.ok){
                    alert("Error found");
                    return;
                }
                return(response.json());
            })
            .then((data)=>{
                this.displaytoprated(data);
            })
        },
        displaytoprated: function(data){
            let toparr = [];
            for (let i=0; i<18; i++){
                toparr.push(data.results[i].backdrop_path);
            }
            let y=0;
            toparr.forEach(top=>{
                const div = document.createElement("div");
                div.classList.add("topdiv");
                div.dataset.index=String(y);
                const img = document.createElement("img");
                img.src = "https://image.tmdb.org/t/p/w500"+top;
                img.classList.add("topimg");
                const names = document.createElement("p");
                names.classList.add("names2");
                names.innerHTML = data.results[y].title;
                div.appendChild(img);
                div.appendChild(names);
                document.getElementById("top_rated").appendChild(div);
                
                y++;
            })
            const topdivs = document.querySelectorAll(".topdiv");
            topdivs.forEach(topdiv=>{
                topdiv.addEventListener("click", function(){
                    const info = data.results[topdiv.dataset.index];
                    console.log(info);
                    localStorage.setItem("mvinfo", JSON.stringify(info));
                    window.location.href="movie.html";
                    })})
                }
        }
            toprated.fetchtoprated();

    }

if (document.getElementById("preloader")){
window.addEventListener("load", function(){
    document.getElementById("preloader").style.display="none";
})
}