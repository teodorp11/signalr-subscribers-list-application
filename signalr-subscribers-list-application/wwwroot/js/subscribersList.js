// Label DOM element
let lbl_subscribed = document.getElementById("lbl_subscribed");

// Subscribe buttons DOM elements
let btn_channel_a = document.getElementById("btn_channel_a");
let btn_channel_b = document.getElementById("btn_channel_b");
let btn_channel_c = document.getElementById("btn_channel_c");
let btn_channel_d = document.getElementById("btn_channel_d");

// Unsubscribe buttons DOM elements
let btn_un_channel_a = document.getElementById("btn_un_channel_a");
let btn_un_channel_b = document.getElementById("btn_un_channel_b");
let btn_un_channel_c = document.getElementById("btn_un_channel_c");
let btn_un_channel_d = document.getElementById("btn_un_channel_d");

// Trigger notification buttons DOM elements
let trigger_channel_a = document.getElementById("trigger_channel_a");
let trigger_channel_b = document.getElementById("trigger_channel_b");
let trigger_channel_c = document.getElementById("trigger_channel_c");
let trigger_channel_d = document.getElementById("trigger_channel_d");


// Creating a connection
var connection = new signalR.HubConnectionBuilder()
    //.configureLogging(signalR.LogLevel.Information)
    .withUrl("/hubs/subscribers-list").build();

// Event Handlers for Subscribe buttons
btn_channel_a.addEventListener("click", function (event) {
    connection.send("Subscribe", "Channel A");
    event.preventDefault();
});
btn_channel_b.addEventListener("click", function (event) {
    connection.send("Subscribe", "Channel B");
    event.preventDefault();
});
btn_channel_c.addEventListener("click", function (event) {
    connection.send("Subscribe", "Channel C");
    event.preventDefault();
});
btn_channel_d.addEventListener("click", function (event) {
    connection.send("Subscribe", "Channel D");
    event.preventDefault();
});

// Event Handlers for Unsubscribe buttons
btn_un_channel_a.addEventListener("click", function (event) {
    connection.send("Unsubscribe", "Channel A");
    event.preventDefault();
});
btn_un_channel_b.addEventListener("click", function (event) {
    connection.send("Unsubscribe", "Channel B");
    event.preventDefault();
});
btn_un_channel_c.addEventListener("click", function (event) {
    connection.send("Unsubscribe", "Channel C");
    event.preventDefault();
});
btn_un_channel_d.addEventListener("click", function (event) {
    connection.send("Unsubscribe", "Channel D");
    event.preventDefault();
});

// Event Handlers for Trigger Notification buttons
trigger_channel_a.addEventListener("click", function (event) {
    connection.send("TriggerChannelNotifications", "Channel A");
    event.preventDefault();
});
trigger_channel_b.addEventListener("click", function (event) {
    connection.send("TriggerChannelNotifications", "Channel B");
    event.preventDefault();
});
trigger_channel_c.addEventListener("click", function (event) {
    connection.send("TriggerChannelNotifications", "Channel C");
    event.preventDefault();
});
trigger_channel_d.addEventListener("click", function (event) {
    connection.send("TriggerChannelNotifications", "Channel D");
    event.preventDefault();
});

// Receiving events from the hub
connection.on("newSubscriberAddedToList", (channel) => {
    toastr.success(`Member subscribed to ${channel}`);
});

connection.on("newSubscriberRemovedFromList", (channel) => {
    toastr.warning(`Member unsubscribed from ${channel}`);
});

connection.on("triggerChannelNotifications", (channel) => {
    toastr.success(`A new notification for ${channel} has been launched.`);
});


// Subscription status event
connection.on("subscriptionStatus", (subscribersList, channel, hasSubscribed) => {
    lbl_subscribed.innerText = subscribersList;

    if (hasSubscribed) {
    // subscribed
        switch (channel) {
            case 'channel a':
                btn_channel_a.style.display = "none";
                btn_un_channel_a.style.display = "";
                break;
            case 'channel b':
                btn_channel_b.style.display = "none";
                btn_un_channel_b.style.display = "";
                break;
            case 'channel c':
                btn_channel_c.style.display = "none";
                btn_un_channel_c.style.display = "";
                break;
            case 'channel d':
                btn_channel_d.style.display = "none";
                btn_un_channel_d.style.display = "";
                break;
            default:
                break;
        }

        toastr.success(`You have Subscribed Successfully. ${channel}`);
    }
    else {

        console.log(channel);

        // unsubscribed
        switch (channel) {
            case 'channel a':
                btn_channel_a.style.display = "";
                btn_un_channel_a.style.display = "none";
                break;
            case 'channel b':
                btn_channel_b.style.display = "";
                btn_un_channel_b.style.display = "none";
                break;
            case 'channel c':
                btn_channel_c.style.display = "";
                btn_un_channel_c.style.display = "none";
                break;
            case 'channel d':
                btn_channel_d.style.display = "";
                btn_un_channel_d.style.display = "none";
                break;
            default:
                break;
        }

        toastr.success(`You have Unsubscribed Successfully. ${channel}`);
    }

})



// Starting the connection
function fulfilled() {
    // Console Message
    console.log("Connection to User Hub Successful");
}
function rejected() {
    // Console Message
    console.log("Connection to User Hub Failed");
}

connection.start().then(fulfilled, rejected);