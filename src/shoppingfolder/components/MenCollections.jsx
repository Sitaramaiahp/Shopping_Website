
import React from 'react'

const MenCollections = (props) => {

    const {title, image1, image2, image3, image4, image5, image6} = props.Men;

  return (
    <div className='menSection section-p'>
        <h2>{title}</h2>
        <div className="collection">
            <div className="collection-image">
                <img src={image1} alt={title} />
            </div>
            <div className="collection-image">
                <img src={image2} alt={title} />
            </div>
            <div className="collection-image">
                <img src={image3} alt={title} />
            </div>
            <div className="collection-image">
                <img src={image4} alt={title} />
            </div>
            <div className="collection-image">
                <img src={image5} alt={title} />
            </div>
            <div className="collection-image">
                <img src={image6} alt={title} />
            </div>
        </div>
    </div>
  )
}

export default MenCollections