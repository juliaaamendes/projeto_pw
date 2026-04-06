import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import R from './assets/R.png'
import cm from './assets/cm.png'
import RFE from './assets/RFE.png'
import logo from './assets/Site-logo.ico'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={R} className="base" width="170" height="179" alt="" />
        </div>
        <div>
          <h1>Rainbow Dash</h1>
          <p>Rainbow Dash é uma pônei Pégaso fêmea e uma das personagens principais de My Little Pony: </p>
          <p>A Amizade é Mágica. Ela mantém o clima e limpa os céus em Ponyville.</p>
        </div>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <img src={cm} width="50" class= "cm"/>
            <h2>Cutie Mark</h2>
          </div>
          <p>Rainbow Dash menciona em Em Busca da Marca Especial que ela foi à primeira de sua classe a conseguir a sua bela marca. </p>
          <p>Ela conta para as Pretendentes da Bela Marca em As Crônicas das Marcas a história de como ela conseguiu a sua bela marca. </p>
          <p>Sua história se passa no acampamento de voo de verão, onde ela defende Fluttershy de alguns valentões, que a chamam de Rainbow "Crash", que também é o apelido que Spike usa em Rédea nas Fofocas. Um dos valentões, Hoops, já tem a sua bela marca enquanto Rainbow Dash e Fluttershy ainda não. </p>
          <p>Ela desafia os dois valentões para uma corrida aérea e durante a corrida, ela descobre a sua paixão pela velocidade e por, em suas palavras, "ganhar". Ao cruzar um portão próximo ao chão, ela realiza seu primeiro Arco-íris Sônico, não só ganhando sua bela marca, mas também, inadvertidamente, permitindo que suas futuras amigas de Ponyville ganhassem as suas próprias belas marcas.</p>
        </div>
        <div id="social">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <img src={RFE} width="50"/>
            <h2>Friendship Element:</h2>
          </div>
          <h3>Lealdade</h3>
          <p>Os shadowbolts testam a lealdade de Rainbow Dash.</p>
          <p>Em A Amizade é Mágica, Parte 2, Nightmare Moon testa a lealdade de Rainbow Dash, criando uma ilusão de uma equipe de voo de elite chamado de "Shadowbolts".</p>
          <p>Os Shadowbolts oferecem a Rainbow Dash uma posição entre eles, desde que ela abandone suas amigas e sua busca para encontrar os Elementos da Harmonia.</p>
          <p>Rainbow Dash opta por ficar com as amigas. Quando elas enfrentam Nightmare Moon no Castelo Real das Duas Irmãs, Twilight Sparkle declara que Rainbow Dash representa o espírito da lealdade.</p>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
