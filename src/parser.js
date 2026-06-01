function parseLine(line){
    const parts = line.trim().split(/\s+/);
    if(parts.length !== 6){
        return null;
    }

    const timestamp= cleanTimestamp(parts[0]);
    if (timestamp=== null){
        return null
    }
    const ip= parts[1];
    const method= parts[2];
    const endpoint= parts[3];
    const status= cleanStatus(parts[4]);
    if(status===null){
        return null;
    }
    const duration= cleanDuration(parts[5]);
    if(duration=== null){
        return null;
    }

  return  {
        timestamp : timestamp,
        ip : ip,
        method :method,
        endpoint : endpoint,
        status: status,
        duration: duration
    };
};

const cleanDuration= (duration)=>{
    if(duration.endsWith("ms")){
    duration=duration.slice(0,-2);
    duration=Number(duration);
    if(Number.isNaN(duration)){
        return null;
    }
    return duration;
    }
    else if(duration.endsWith("s")){
    duration=duration.slice(0,-1);
    duration = Number(duration);
     if(Number.isNaN(duration)){
        return null;
    }
    return duration*1000;
    }else{
        duration=Number(duration);
        if(Number.isNaN(duration)){
        return null;
    }
      return duration;
    }
}

const cleanStatus=(status)=>{
     if(status==="-"){
        return null;
     }
        status=Number(status);
        if( Number.isNaN(status)){
           return null;
        }
            return status;
}

const cleanTimestamp=(date)=>{
 const d= new Date(date);
 if(Number.isNaN(d.getTime())){
    return null;
 }
 return date;
}

export default parseLine;