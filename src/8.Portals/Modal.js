import React from 'react'
import './style.css'
import ReactDOM from 'react-dom';

function Modal(props) {
  return (
    ReactDOM.createPortal(<div className='modal-overlay'>
        <div className='modal-text'>
            <h3>Modal Header</h3>
            <h3>Modal Body</h3>
            <h3>Modal Footer</h3>
            <h4>Name: {props.name}</h4>
            <button onClick={props.toggleModal}>Close modal</button>
        </div>
    </div>, document.getElementById('portal-root'))
    
  )
}

export default Modal
