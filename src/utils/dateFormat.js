function extractDate(date) {
    const dateObj = new Date(date);
    const [month, day, year] = [
        dateObj.getMonth(),
        dateObj.getDate(),
        dateObj.getFullYear(),
    ];
    
    return (day + "/"+ (month) + "/"+ year) ;
}

export default extractDate; 