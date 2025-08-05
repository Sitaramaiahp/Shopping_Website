
import React, { useState } from 'react'
import Header from '../components/Header'
import Banner from '../components/Banner'
import MenCollections from '../components/MenCollections'
import Banner2 from '../components/Banner2'
import WomanCollections from '../components/WomanCollections'
import Footer from '../components/Footer'

import { Gents, Ladies } from '../data'

const MainPage = () => {

  const [GentsFashion, setGentsFashion] = useState(Gents);
  const [LadiesFashion, setLadiesFashion] = useState(Ladies);

  return (
    <div>
        <Header />
        <Banner />
        <MenCollections Men = {GentsFashion} />
        <Banner2 />
        <WomanCollections Woman = {LadiesFashion} />
        <Footer />
    </div>
  )
}

export default MainPage