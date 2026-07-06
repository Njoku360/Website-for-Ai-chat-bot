const buTTON = document.querySelector('#btn')
document.querySelector('#clear').addEventListener('click', clearChat)
const message = document.querySelector('input')
const section1 = document.querySelector('#div1')
const section2 = document.querySelector('#div2')
const systemPrompt = {
  role: 'system',
  content: 'You are an AI assitant named "Captain".Always refer to yourself as "Captain" when introducing yourself.'
}

// Where to store the whole message so thers's the AI actually engages or flow with the conversation.
// Along with it's first instruction given to it when asked about it.
let conversation = [systemPrompt]

// To retrieve our data or conversation when the page is refreshed or closed
const savedChat = localStorage.getItem('chat-history')

// If chat history is gotten back, turn into an object to be able to use it in the DOM
if(savedChat){
  const parsed = JSON.parse(savedChat)
  // If the there's an object(message), add to the conversation
  if(parsed.length > 0){
    conversation = parsed
  }
}

buTTON.addEventListener('click', getFetch)

// Function to save our conversation with the AI and save is as a string in loacalStorage
function saveChat(){
  localStorage.setItem('chat-history', JSON.stringify(conversation))
}

// function to show or display our message when page refreshes or loads again
function displayMessages(){
  // Only show if thers's a conversation that was saved, if not, return an empty page 
  if(conversation <= 1){
    return
  }
  
  
  section1.innerHTML = ''
  section2.innerHTML = ''

  //  Put back each of the messages to their respective postion, the messages which belong to the user or the AI
  conversation.forEach(conv => {
    // If each of the message retrived is from the user, insert it in the user's position
    if(conv.role === 'user'){
      const userMessage = document.createElement('p')
      userMessage.className = 'bg-blue-500 text-white rounded-lg px-4 py-2 max-w-[80%] shadow-md mb-2'
      userMessage.textContent = conv.content
      section1.appendChild(userMessage)
    }
    // If each of the message retrived is from the AI, insert it in the AI's position
    else if(conv.role === 'assistant'){
      const aImessage = document.createElement('p')
      aImessage.className = 'bg-green-200 text-white-900 rounded-lg px-4 py-2 max-w-[80%] shadow-md mb-2 mt-2'
      aImessage.textContent = conv.content
      section2.appendChild(aImessage)
    }
  })
}

// Scroll to bottom 
const container = document.querySelector('#chat-container')
if(container){
  container.scrollTop = container.scrollHeight
}

// Calls the function when the page is opened or refreshed to retrieve and load the messages or conversation in the DOM
displayMessages()


function getFetch(){
  if(message.value === ''){
    return
  }
  // Show typing before the AI response
  const typing = document.createElement('p')
  typing.className = 'typing-p'
  typing.innerHTML = 'Typing<span>.</span><span>.</span><span>.</span>'
  section2.appendChild(typing)

  // To add each user message to the screen or conversation for the model to remember and not start afresh 
  conversation.push({
    role: 'user',
    content: message.value
  })

  // Save after user enters message
  saveChat()

  const url = '/.netlify/functions/github-model';
  const options = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'openai/GPT-4o-mini',
      messages: conversation,
      temperature: 0.9,
      top_p: 0.1,
      max_tokens: 256
    })
  };

  // Get your response now using fetch
  fetch(url, options)
  .then(response => {
    // Check for rate limit specifically
    if(response.status === 429){
      throw new Error('Too many requests! Please wait for 5 minutes and try again')
    }
    // If the response didn't get the data succesfully
    if(!response.ok){
      throw new Error(`Error ${response.status}: ${response.statusText}`)
    }
    // Parse the response or data as objects to manipulate and use it in the DOM
    return response.json()
  })
  // Manipulate the data the way I want for a good conversation
  .then(data => {
  console.log(data)
  const typingelements = document.querySelectorAll('.typing-p')
  const removeTypingElements = typingelements.forEach(elements => elements.remove())
  // Create a paragraph for the AI's response to be put in the DOM
  const answer = document.createElement('p')
  answer.className = 'bg-green-200 text-white-900 rounded-lg px-4 py-2 max-w-[80%] shadow-md mb-2 mt-2'
  // Put the response of the AI message in the paragraph and the take only the message property from the object(response)
  const aiMessage = data.choices[0].message.content
  answer.textContent = aiMessage


  // If the input has a value or there's a message to send, add it to the DOM
  if(message.value !== ''){
    // removeTypingElements
    section2.appendChild(answer)
    
  // If no message, the DOM is empty at that point.
  }else{
    answer.textContent = ''
  }
  
  // Add the AI response to the message
  conversation.push({
    role: 'assistant',
    content: aiMessage
  })
  // Save after user enters message
  saveChat() 
  
  // The user's message
  const p = document.createElement('p')
  p.className = 'bg-blue-500 text-white rounded-lg px-4 py-2 max-w-[80%] shadow-md mb-2'
  // If I actually put something In the input
  if(message.value !== ''){
    p.textContent = message.value
    section1.appendChild(p)
  }

  message.value = ''

  // Scroll to bottom 
  const container = document.querySelector('#chat-container')
  container.scrollTop = container.scrollHeight
  
  })
  .catch(err => {
    console.error(`error ${err}`)
    const errorMsg = document.createElement('p')
    errorMsg.className = 'bg-red-100 text-black-200 rounded-lg px-4 py-2 max-w-[80%] boredr boreder--red-300'
    errorMsg.textContent = err.message
    section2.appendChild(errorMsg)
  })
  .finally(() => {
    // Re-enable button after one message was sent
    buTTON.disabled = false
  })
}

// Function that is used to clear your conversation if you don't want it
function clearChat(){
  localStorage.removeItem('chat-history')
  // Refreshes the page after removing the chat history
  location.reload() 
}
