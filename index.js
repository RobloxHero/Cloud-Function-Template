import functions from '@google-cloud/functions-framework'
import { Client, Environment, ApiError } from 'square'

const functionName = process.env.Function_Name
console.log(functionName)

const client = new Client({
  accessToken: process.env.SQUARE_ACCESS_TOKEN,
  environment: Environment.Sandbox,
});

const { locationsApi } = client;

functions.http('sendmail', async (req, res) => {
  try {
    res.set('Access-Control-Allow-Origin', '*');
    if (req.method === 'OPTIONS') {
      res.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
      res.set('Access-Control-Allow-Headers', 'Origin, Content-Type, Accept');
      res.set('Access-Control-Max-Age', '3600');
      res.status(204).send('');
    } else {
      const body = req.body
      res.status(200).send('success');
    }
  }
  catch(error){
    res.status(500).send(error)
  }
});