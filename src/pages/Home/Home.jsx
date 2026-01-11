import React, { useEffect, useState } from 'react';
import Disney from '../../components/Disney/Disney';
import { apiClient } from '../../data/apiClient';
import Smile from '../Smile/Smile';
import Fox from '../Fox/Fox';

const API = "https://emojihub.yurace.pro/api/all";

function Home() {
  const [people, setPeople] = useState([]);
  const [emoj, setEmoj] = useState([]);

  useEffect(() => {
    apiClient.get("/charaterc")
      .then(res => setPeople(res.data.data))
      .catch(err => console.log(err));

    fetch(API)
      .then(res => res.json())
      .then(data => setEmoj(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <Disney data={people} />
      <Smile data={emoj} />
      <Fox />
    </div>
  );
}

export default Home;
