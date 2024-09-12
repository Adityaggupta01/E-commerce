import React, { Fragment, useEffect, useState } from "react";
import "./newProduct.css";
import { useSelector, useDispatch } from "react-redux";
import { clearErrors, addNewProduct } from "../../actions/productAction";
//import { useAlert } from "react-alert";
import Button from '@mui/material/Button';
import MetaData from "../layout/MetaData";
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import DescriptionIcon from "@mui/icons-material/Description";
import StorageIcon from "@mui/icons-material/Storage";
import SpellcheckIcon from "@mui/icons-material/Spellcheck";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
//import SideBar from "./Sidebar";
import { NEW_PRODUCT_RESET } from "../../constants/productConstants";
import { useNavigate } from "react-router-dom";

const NewProduct = () => {
    const navigate=useNavigate();
  const dispatch = useDispatch();
 

  const { loading, error, success } = useSelector((state) => state.product);

  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [Stock, setStock] = useState(0);
  const [images, setImages] = useState([]);
  const [imagesPreview, setImagesPreview] = useState([]);

  const categories = [
    "Laptop",
    "Footwear",
    "Bottom",
    "Tops",
    "Attire",
    "Camera",
    "SmartPhones",
  ];
  // const startRecording = () => {
  //   navigator.mediaDevices.getUserMedia({ audio: true })
  //     .then(stream => {
  //       const mediaRecorder = new MediaRecorder(stream);
  //       let audioChunks = [];
  
  //       mediaRecorder.ondataavailable = (event) => {
  //         audioChunks.push(event.data);
  //       };
        
  //       mediaRecorder.onstop = () => {
  //         console.log('audio chunks',audioChunks)
  //         const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
  //         audioChunks = [];
          
  //         //transcribeAudio(audioBlob);
  //       };
  
  //       mediaRecorder.start();
  
  //       setTimeout(() => {
  //         mediaRecorder.stop();
  //       }, 5000); // Stop recording after 5 seconds
  //     });
  // };
  // const [transcript, setTranscript] = useState('');
  // const [isListening, setIsListening] = useState(false);

  // useEffect(() => {
  //   const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  //   if (!SpeechRecognition) {
  //     console.error("Your browser doesn't support Speech Recognition.");
  //     return;
  //   }

  //   const recognition = new SpeechRecognition();
  //   recognition.continuous = true;
  //   recognition.interimResults = true;
  //   recognition.lang = 'en-US';

  //   recognition.onstart = () => {
  //     setIsListening(true);
  //     console.log('Voice recognition started. You can speak now.');
  //   };

  //   recognition.onresult = (event) => {
  //     const interimTranscript = Array.from(event.results)
  //       .map(result => result[0])
  //       .map(result => result.transcript)
  //       .join('');

  //     setTranscript(interimTranscript);
  //     console.log('Transcribed Text:', interimTranscript);
  //   };

  //   recognition.onerror = (event) => {
  //     console.error('Speech recognition error:', event.error);
  //   };

  //   recognition.onend = () => {
  //     setIsListening(false);
  //     console.log('Voice recognition ended.');
  //   };

  //   if (isListening) {
  //     recognition.start();
  //   } else {
  //     recognition.stop();
  //   }

  //   return () => {
  //     recognition.stop();
  //   };
  // }, [isListening]);

  useEffect(() => {
    if (error) {
      alert.error(error);
      dispatch(clearErrors());
    }

    if (success) {
      alert.success("Product Created Successfully");
      navigate.push("/admin/dashboard");
      dispatch({ type: NEW_PRODUCT_RESET });
      
    }
  }, [dispatch, alert, error, navigate, success]);

  const createProductSubmitHandler = (e) => {
    e.preventDefault();

    const myForm = new FormData();

    myForm.set("name", name);
    myForm.set("price", price);
    myForm.set("description", description);
    myForm.set("category", category);
    myForm.set("Stock", Stock);

    images.forEach((image) => {
      myForm.append("images", image);
    });
    console.log(50);
    dispatch(addNewProduct(myForm));
    
  };

  const createProductImagesChange = (e) => {
    const files = Array.from(e.target.files);

    setImages([]);
    setImagesPreview([]);

    files.forEach((file) => {
      const reader = new FileReader();

      reader.onload = () => {
        if (reader.readyState === 2) {
          setImagesPreview((old) => [...old, reader.result]);
          setImages((old) => [...old, reader.result]);
        }
      };

      reader.readAsDataURL(file);
    });
  };

  return (
    <Fragment>
      <MetaData title="Create Product" />
      <div className="dashboard">
        
        <div className="newProductContainer">
          <form
            className="createProductForm"
            encType="multipart/form-data"
            onSubmit={createProductSubmitHandler}
          >
            <h1>Create Product</h1>

            <div>
              <SpellcheckIcon />
              <input
                type="text"
                placeholder="Product Name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <AttachMoneyIcon />
              <input
                type="number"
                placeholder="Price"
                required
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>

            <div>
              <DescriptionIcon />

              <textarea
                placeholder="Product Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                cols="30"
                rows="1"
              ></textarea>
            </div>

            <div>
              <AccountTreeIcon />
              <select onChange={(e) => setCategory(e.target.value)}>
                <option value="">Choose Category</option>
                {/* {categories.map((cate) => (
                  
                ))} */}
              </select>
            </div>

            <div>
              <StorageIcon />
              <input
                type="number"
                placeholder="Stock"
                required
                onChange={(e) => setStock(e.target.value)}
              />
            </div>

            <div id="createProductFormFile">
              <input
                type="file"
                name="avatar"
                accept="image/*"
                onChange={createProductImagesChange}
                multiple
              />
            </div>

            <div id="createProductFormImage">
              {imagesPreview.map((image, index) => (
                <img key={index} src={image} alt="Product Preview" />
              ))}
            </div>

            <Button
              id="createProductBtn"
              type="submit"
              disabled={loading ? true : false}
            >
              Create
            </Button>
            <div>
      {/* <button onClick={startRecording}>Start Recording</button> */}
      {/* <button onClick={() => setIsListening(prevState => !prevState)}>
        {isListening ? 'Stop Listening' : 'Start Listening'}
      </button> */}
    </div>
          </form>
        </div>
      </div>
    </Fragment>
  );
};
export default NewProduct;
