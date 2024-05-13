function extractDate(date) {
    const dateObj = new Date(date);
    const [month, day, year] = [
        dateObj.getMonth(),
        dateObj.getDate(),
        dateObj.getFullYear(),
    ];
    
    return (day+1 + "/"+ (month + 1) + "/"+ year) ;
}

export default extractDate; 