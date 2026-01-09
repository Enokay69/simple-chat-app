const jamesSelectorBtn = document.querySelector('#james-selector')
const triciaSelectorBtn = document.querySelector('#tricia-selector')
const chatHeader = document.querySelector('.chat-header')
const chatMessages = document.querySelector('.chat-messages')
const chatInputForm = document.querySelector('.chat-input-form')
const chatInput = document.querySelector('.chat-input')
const clearChatBtn = document.querySelector('.clear-chat-button')

const messages = JSON.parse(localStorage.getItem ('messages')) || []

const createchatMessagesElement = (message) => `
<div class="message ${message.sender === 'James' ? 'blue-bg' : 'gray-bg'}">
<div class= "message-sender">${message.sender}</div>
<div class= "message-text">${message.text}</div>
<div class= "message-timestamp">${message.timestamp}</div>
</div>
`

window.onload = () => (
    messages.forEach((message) => {
        chatMessages.innerHTML += createchatMessagesElement(message)
    })
)

let messageSender ='James'

const updateMessageSender =(name) => {
    messageSender = name
    chatHeader.innerText = `${messageSender} chatting...`
    chatInput.placeholder = `Type here, ${messageSender}...`

    if (name === 'James') {
        jamesSelectorBtn.classList.add('active-person')
        triciaSelectorBtn.classList.remove('active-person')
    }
    if (name === 'Tricia') {
        triciaSelectorBtn.classList.add('active-person')
        jamesSelectorBtn.classList.remove('active-person')
    }

chatInput.focus()
}

jamesSelectorBtn.onclick = () => updateMessageSender('James')
triciaSelectorBtn.onclick = () => updateMessageSender('Tricia')

const sendMessage = (e) => {
    e.preventDefault()

    const timestamp =new Date().toLocaleString('en-Us', {hour: 'numeric', minute: 'numeric', hour12: true})
    const message = {
        sender: messageSender,
        text: chatInput.value,
        timestamp,
}

messages.push(message)
localStorage.setItem('messages', JSON.stringify (messages) )
chatMessages.innerHTML += createchatMessagesElement(message)

chatInputForm.reset()
chatMessages.scrollTop =chatMessages.scrollHeight
}

chatInputForm.addEventListener('submit', sendMessage)

clearChatBtn.addEventListener('click', () => {
    localStorage.clear()
    chatMessages.innerHTML = ''
})