import React from 'react'
import Navbar from '../components/Navbar'
import Banner from '../components/Banner'
import Row from '../components/Row'
import Footer from '../components/Footer'
import projects from '../data/projects'

const Home = () => {
  return (
    <div className="home">
      <Navbar />
      <Banner />
      {projects.map((category, index) => (
        <Row key={index} title={category.title} items={category.items} />
      ))}
      <Footer />
    </div>
  )
}

export default Home
