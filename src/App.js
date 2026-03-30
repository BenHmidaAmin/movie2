import logo from './logo.svg';
import './App.css';
import Navbarr from './components/Navbarr';
import { useState } from 'react';
import Movielist from './components/Movielist';
import Main from './components/Main';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [movies, setMovies] = useState([
    {
    name: "Red Notice",
    posterUrl: "https://image.tmdb.org/t/p/w500/lAXONuqg41NwUMuzMiFvicDET9Y.jpg",
    description: "An FBI profiler teams up with the world's greatest art thief to catch an even more notorious criminal.",
    rating: 3.2
  },
  {
    name: "The Adam Project",
    posterUrl: "https://image.tmdb.org/t/p/w500/wFjboE0aFZNbVOF05fzrka9Fqyx.jpg",
    description: "A time-traveling pilot teams up with his younger self to save the future.",
    rating: 3.6
  },
  {
    name: "Bird Box",
    posterUrl: "https://image.tmdb.org/t/p/w500/rGfGfgL2pEPCfhIvqHXieXFn7gp.jpg",
    description: "A mother and her children struggle to survive in a world where mysterious forces cause people to take their own lives.",
    rating: 3.5
  },
  {
    name: "Extraction",
    posterUrl: "https://image.tmdb.org/t/p/w500/nygOUcBKPHFTbxsYRFZVePqgPK6.jpg",
    description: "A fearless black-market mercenary embarks on a deadly mission to rescue a kidnapped crime lord's son.",
    rating: 3.6
  },
  {
    name: "The Irishman",
    posterUrl: "https://image.tmdb.org/t/p/w500/mbm8k3GFhXS0ROd9AD1gqYbIFbM.jpg",
    description: "An aging hitman recalls his past involvement with the Bufalino crime family and the disappearance of Jimmy Hoffa.",
    rating: 4.3
  },
  {
    name: "Don't Look Up",
    posterUrl: "https://image.tmdb.org/t/p/w500/th4E1yqsE8DGpAseLiUrI60Hf8V.jpg",
    description: "Two astronomers try to warn humanity about a planet-killing comet heading toward Earth.",
    rating: 3.7
  },
  {
    name: "The Gray Man",
    posterUrl: "https://image.tmdb.org/t/p/w500/8cXbitsS6dWQ5gfMTZdorpAAzEH.jpg",
    description: "A CIA operative on the run from a sociopathic mercenary uncovers dark agency secrets.",
    rating: 3.3
  },
  {
    name: "Enola Holmes",
    posterUrl: "https://image.tmdb.org/t/p/w500/riYInlsq2kf1AWoGm80JQW5dLKp.jpg",
    description: "Sherlock Holmes' rebellious teenage sister solves mysteries while searching for her missing mother.",
    rating: 3.8
  },
  {
    name: "Glass Onion: A Knives Out Mystery",
    posterUrl: "https://s3.amazonaws.com/nightjarprod/content/uploads/sites/192/2022/10/25111047/gOrfE0tX7aLjRR12vveQvBHHGa.jpg",
    description: "Detective Benoit Blanc travels to a private island to solve a murder involving a group of wealthy friends.",
    rating: 4.0
  },
  {
    name: "The Mother",
    posterUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmIfngQeZioDy-VhFApmte5RA5yi8CF0UJ8vv7xNP5GrZVm-pMHqoI7LbStuOFsSPgHP1f&s=10",
    description: "A deadly assassin comes out of hiding to protect the daughter she once abandoned from dangerous enemies.",
    rating: 3.2
  },
  {
    name: "The Kissing Booth",
    posterUrl: "https://image.tmdb.org/t/p/w500/7Dktk2ST6aL8h9Oe5rpk903VLhx.jpg",
    description: "A high-school student’s first kiss with her best friend's brother leads to unexpected romance and conflict.",
    rating: 3.0
  },
  {
    name: "Do Revenge",
    posterUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMEAOW53vXmduhFp6uCZgPrIn9PtFPvwrPIMgNhD-DvyKJJsC5ttOTekgagSz2WqzEsz0S9Q&s=10",
    description: "Two high-school students form an unlikely alliance to take revenge on each other's bullies.",
    rating: 3.6
  },
  {
    name: "The Lovebirds",
    posterUrl: "https://m.media-amazon.com/images/M/MV5BM2FlZTJmMDktNGMwYy00NjNiLTg2MTItYmNkODRkNDFhMjA5XkEyXkFqcGc@._V1_QL75_UX190_CR0,0,190,281_.jpg",
    description: "A couple accidentally becomes involved in a murder mystery and must clear their names.",
    rating: 3.1
  },
  {
    name: "Afterlife of the Party",
    posterUrl: "https://dnm.nflximg.net/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABUEY3tnruECSpcZwDaQLbsJ9oS2ttHUoI25WeUlwnWyfU837MVsYU9c4lH_Z9WCm8I56GXzGDcsldZXTCyHGWFNChuEamSZfshPH.jpg?r=f4e",
    description: "A social butterfly who dies unexpectedly gets a second chance to fix mistakes from her life.",
    rating: 3.0
  },
  {
    name: "KPop Demon Hunters",
    posterUrl: "https://cdn.premiumkino.de/movie/3615/67d5c1891fc63bc231d0253c0fa6e314_w900.webp",
    description: "A group of K-pop superstars secretly protect the world by battling supernatural demons.",
    rating: 4.1
  }
  ]);
  const [text,settext] = useState("");
  const [rate,setrate] = useState("");
  return (
    <div>
      <Navbarr settext={settext} />
      <Main movies={movies} setMovies={setMovies} />
      <Movielist movies={movies} text={text} setrate={setrate} rate={rate} />


    </div>
  );
}

export default App;
