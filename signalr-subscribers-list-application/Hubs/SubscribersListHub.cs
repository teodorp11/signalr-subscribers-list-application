using Microsoft.AspNetCore.SignalR;

namespace signalr_subscribers_list_application.Hubs
{
    public class SubscribersListHub : Hub
    {
        public static List<string> Subscribers { get; set; } = new List<string>();

        public async Task Subscribe(string channel)
        {
            if (!Subscribers.Contains(Context.ConnectionId + ":" + channel))
            {
                Subscribers.Add(Context.ConnectionId + ":" + channel);

                string subscribersList = "";
                foreach (var sub in Subscribers)
                {
                    if (sub.Contains(Context.ConnectionId))
                    {
                        subscribersList += sub.Split(':')[1] + " ";
                    }
                }

                await Clients.Caller.SendAsync("subscriptionStatus", subscribersList, channel.ToLower(), true);
                await Clients.Others.SendAsync("newSubscriberAddedToList", channel);


                await Groups.AddToGroupAsync(Context.ConnectionId, channel);
            }
        }

        public async Task Unsubscribe(string channel)
        {
            if (Subscribers.Contains(Context.ConnectionId + ":" + channel))
            {
                Subscribers.Remove(Context.ConnectionId + ":" + channel);

                string subscribersList = "";
                foreach (var sub in Subscribers)
                {
                    if (sub.Contains(Context.ConnectionId))
                    {
                        subscribersList += sub.Split(':')[1] + " ";
                    }
                }

                await Clients.Caller.SendAsync("subscriptionStatus", subscribersList, channel.ToLower(), false);
                await Clients.Others.SendAsync("newSubscriberRemovedFromList", channel);


                await Groups.RemoveFromGroupAsync(Context.ConnectionId, channel);
            }
        }

        public async Task TriggerChannelNotifications(string channel)
        {
            await Clients.Group(channel).SendAsync("triggerChannelNotifications", channel);
        }
    }
}
