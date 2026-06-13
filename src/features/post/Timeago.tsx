// create a time string 
import { parseISO , formatDistanceToNow } from "date-fns";

const Timeago = ({timeStamp}:{timeStamp:string}) => {
    let timeAgo ="";
    let timeStampDate = parseISO(timeStamp);
    const now = new Date();
    const seconds = (now.getTime() - timeStampDate.getTime()) / 1000;
    if(seconds < 60){
        timeAgo = "Just now";}
        
        else if(seconds < 3600){
            const minutes = Math.floor(seconds / 60);
            timeAgo = `${minutes} minute${minutes > 1 ? "s" : ""}`;
        }
        else if(seconds < 86400){
            const hours = Math.floor(seconds / 3600);
            timeAgo = `${hours} hour${hours > 1 ? "s" : ""}`;
        }
        else{
            const days = Math.floor(seconds / 86400);
            timeAgo = `${days} day${days > 1 ? "s" : ""}`;
        }       
        timeAgo = formatDistanceToNow(timeStampDate, { addSuffix: true });
    return (
    <div>
      <h3>Time Ago: {`${timeAgo} ago `}</h3>

    </div>
  )
}

export default Timeago
