import React, { useState } from "react";
import { Filter, MapPin, ChevronRight, Stethoscope, AlertTriangle, ShieldCheck, ArrowLeft, CheckCircle, User, Phone, MessageSquare, Clock, X, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NGOFlowProps {
  onLogout: () => void;
}

// ----------------------------------------------------------------------
// DATA MOCKS
// ----------------------------------------------------------------------

const CASES = [
  {
    id: 1,
    reporter: "Atharv",
    location: "Gayatri Nagar",
    disease: "Canine Parvovirus",
    urgency: "Critical",
    time: "1 hour ago",
    distance: "1.2 km away",
    // image: "https://images.unsplash.com/photo-1716384278450-de33ec2ff6e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWNrJTIwZG9nJTIwcmVzdGluZyUyMGZsb29yfGVufDF8fHx8MTc2OTg0OTc4M3ww&ixlib=rb-4.1.0&q=80&w=400",
    image: "https://images.ctfassets.net/4dmg3l1sxd6g/1lUFYgtVhKHe229J4BcTtr/57f56166bff9774a6112d1ed39aa12f9/canine-parvo_header-44046-article.png_-_en?fm=webp&q=75",
    aiAnalysis: {
        diseaseName: "Canine Parvovirus",
        host: "Dog",
        why: "Highly contagious viral disease affecting the gastrointestinal tract.",
        symptoms: ["Severe vomiting", "Bloody diarrhea", "Lethargy"],
        emergency: "Critical",
        action: "Supportive care required by vet",
        prevention: "Preventable via vaccination"
    }
  },
  {
    id: 2,
    reporter: "Bhargav",
    location: "Tuljai Nagar, Vishrambag, Sangli, Sangli Miraj Kupwad, Maharashtra 416415",
    disease: "FLUTD",
    urgency: "High",
    time: "3 hours ago",
    distance: "3.5 km away",
    // image: "https://images.unsplash.com/photo-1676811394045-a00079c71c5c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWNrJTIwY2F0JTIwcmVzdGluZ3xlbnwxfHx8fDE3Njk4NDk3ODN8MA&ixlib=rb-4.1.0&q=80&w=400",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6rEMM8puhLMIPt__bvbZR0Be4Uk1Dfg1OEg&s",
    aiAnalysis: {
        diseaseName: "Feline Lower Urinary Tract Disease (FLUTD)",
        host: "Cat",
        why: "Group of urinary conditions in cats.",
        symptoms: ["Straining", "Pain", "Blood in urine"],
        emergency: "High",
        action: "Requires catheterization and diet management",
        prevention: "Diet management and hydration"
    }
  },
  {
    id: 3,
    reporter: "Riya",
    location: "Savarkar Colony, Vishrambag, Sangli, Sangli Miraj Kupwad, Maharashtra 416415",
    disease: "Rabies (Suspected)",
    urgency: "Critical",
    time: "Yesterday",
    distance: "0.8 km away",
    // image: "https://images.unsplash.com/photo-1644143700312-18f08f667c1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXQlMjBkb2clMjBkaXN0YW5jZXxlbnwxfHx8fDE3Njk4NDk3ODR8MA&ixlib=rb-4.1.0&q=80&w=400",
    image:"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMTEhUSEhMQFhUVFhUVFRUWFxYVFRUVFhUWFhURFRUYHSggGBolHRUVITEhJSkrLi4uGB8zODMsNygtLisBCgoKDg0OGhAQFy0dHR0tLS0rLS0tLS0tLS0tLS0tLS0tLS0tLS0rKy0tLS4tLS0rLS0tKy0tLSstLS0tLS0tLf/AABEIALcBEwMBIgACEQEDEQH/xAAcAAABBQEBAQAAAAAAAAAAAAAFAAIDBAYBBwj/xAA6EAABAwIEBAUCBQMDBAMAAAABAAIRAyEEBRIxBkFRYRMicYGRMqEUscHR8CNCYlLh8QdDkqIVJDP/xAAYAQADAQEAAAAAAAAAAAAAAAABAgMABP/EACERAQEAAgMBAQADAQEAAAAAAAABAhEDEiExQRMiUXFh/9oADAMBAAIRAxEAPwD05cJTZXCVzug7UlKjldlZjpSlNlclYDimpSuFEppKaV0phKzEo3BSKNyTJleqFRrhEKgVWqxRyhQ4sVnDLj2p1EJAWmKcKBinajPQceFWqFW3bKpVCbqaRQxJVJyuV2qo4KeXgVFUapsO1RlTUSklLteppzyomuTpRuTWoMShWJCLVwhldqn29KB4oqhVqq5mVkDr1V0Yes7VrKE1FA+oma1bTJi5Ne5cTCtoELl1dKSdn0cSuSuEphKG3WfKUpkpSsx8pSmylKZqcSmykmlYpFzRuRMSGz5iJjVHITzWW4v4xo4Qtp31PEzGoDuZcLJ1Nja2Nr4lhfoosOHk/SXy3yt9Ay/chB+MuGWYoB+pvi0+ZIAiIhzui68eOdUbl6O5ZxAHFjKw0OeAabtmVAdom7XdjvyJRrUvCsbjMT5G1ajHtYGtZD9IDWny9vf0WmyDjWoyGVdL2zbzEuaDyDjuB3Us+L3w0y/16Y4qF4UWDxjKrQ9hkfcHoRyKkJXNcdGV3tTqTFYZhXO2HubD1SFIjeElwA0BTMTAE9q0xaR0qCqFOUxwVNeCH1WKlVpow+mq1WiubkxLkEvalTKuuoEmAJKa/RTdoAFSrvp/sYOrzzPZJhx2kmNt8OYw6dRgNG7iYHyUPq8QYZh0mqHH/ESP/LZETl/ix47tYAJjYT0DRyWZzDh6m8uDQGaRA9byFaceP7F5w/8Ao7TxtOpZrrxMHeOqhrtWe4bwr6bxq216J62Oy1FZi5ufGY3+qXJj1rNZjSlZ/F4ZbPE4eUJxmEW4+TSbH1KZCjRbG4eEOc1duOW4x1NcqBOYE5wRZWSUpakiz6DLk1JJB2EkuLqaAcEkgkiFIppXSmFYGK4kzss1UmGG3AAaGgFxcS6dyXEzJWMxeYVqouTExEnTrbvIA329iVoq+BFR4YWvcSbhtnvcWkwCZhvLZXcHwLVh2pou4HS4Q0NPlANRpLg422+V2RPW3nuMwNciS37tG+3MIO2nDry09xbv7r1XNuD69JtZzqXiimGue2nUcKjWumXMmzusEHZ21gsLmWWt0irQd4tI6bgRUYXD6KjB9JnnzkdVromquZBnz6JBYQDABE+Vw5SF6DkfFVKoD4jdL23sSWuA3LRE25j3XjvhmxHmsNhfzCYHfe3YqfC49zI0ky0gidp3SZYyjjk9Pz3/AKgVACym1jRbTUMRBF7c9+So5Fm2IqAPqklp2IkCBaZ5LDYmgXAvptZDpdBkGebQdhBndGslw2NFDx6TsHoY7ScO90VXxE6WnckzG03i285x6m5Ve+77GsxWbVsM64L2G97fDkcyjPKVceUw7/SYn26rC4fiEV6ZY49tJnW0j+wg8hcW7KlTbpedJNtkMcZl9+tnOvx65CULB4LiGtSaJIe3Yh0mD6qxU41d/pYPlb+K/he0bEpraBcbLI1uOWagxjZNpM9eQ91zMuI6pIawiILnR0BuCoZ4yfT4Y9qO5hjQx5o0jL/7n7htuXyq+IY2iwAGTAl567m/MoAzMmw6o1riDs7nPuhtLGvqm7naQdu/SeqnjLfq+scZrFq6GPMzcCIBi3yimHy9j2+t/nmhmWZf5QXXIHcx2WqwFAsbqMbfdWmpE7LtmcRhAx9JgBt4lQn1MNH3T6gUjqviPfUiATpaP8WmJ9zJTHBcHNNo83uSu6mqOKooo4KnXXNPqDLZnRWee261maNWYxDbrv4b4MQkpSmOK40roFLCS6EkoPfFyUiuJ9Ot1dTJXQUWOSSSRKSrY+sWU3OG429+asFQYqjrY5p5iPfksynwdTH4itWLC40maGARqhztbtEnaNPyeqDZx/1GruD2MZSok6GscZfDmvu+dgIjkYgrS8KUvD8Wo6BopEHtBuT7NHwvNcX4eNxlWjUb4VV1sOB/3agJID3Ex5mEOno0jeJbvbfBmM92v4jjvEeNXFZ9GtTr0jSc2iSGMJYWtdTeQSCCSTJi57I9keS4arkvilrGvDXmo8ASHU3kQerfK06TIheWYmnUo1HMqM87SRoP0gA/V3HfZafJeKW08uxmGe5zX1Cx1Hw2OhriWio3UJ0wGAgnqU1m4X4C4jIW1sP+Jw7SwtOipROpzmuG9ztbzDrKzJAJ5yImRBB52Xq2UZnTxTRVlv4t7jRq0Zj8QGtL6VZjf7HiYDtpDgd1i+IsGNb3hrhWa7+rScNL6bTzsAHtlzYdcwQDHKmOW/Knljr2fC4frsLxTcJDjvtMgDTFo581tqeQUXDxBIBJPkdYxaQOoifVeWYZxa61iCvR+FM4a9o8QQGkSWwD8TttMd+qlyzLH+2KvHccv65Beb8IBs1KEOdIJ5Ok8++3NDRqDSXWI3BER2/Jet4dtLTLC06gYgQLWvPSy894twLhVLtLRrFwDME9PglQ4ebK5dcluXixmO8Qilirb773/bfZcdpdPa4IQOsx7CeYmxCu4OpI5ienJd0cdDdRZW6/3DvC0mTVBVeSdW30jodx/Oqzz3jxQHdSe47LTcM0GySwy47AmDHQkrm5p9q3FfxezjHNY3wA0NcRED+1vIT1/NWsiewaRpkj7d1mcwY51Y6xfVvM37xZa/hLBuJPMEFpMWCSYeLdvWwwenSCOvvO8Lud4/QwUxHiVPK0dAd3kdgheYZ/Rww8OiW1KwB28wae4Gyq5bRcf61Ul1Z4lzjyBuGNHIJMv7eBvr6IMZAAHIAJj2qZq5UClyRzZKbiquINlZeqOIcuKz1EJxt1m8cy60eKQHMQuriNAlwShdcuhdTJWhJSAJJNs92TUgkradLhXQEl1bTbOCSQTgjophTSnppW0CCqHRUY0x4rC0mJ+f5zXj3E7arMW6r9L2PZWaRbSWlpbpncNsPZe0MXn/H+Ad4oqiNwA2AAQ5ji8F3fQ6x5bc03H54OV36E8R1qdXB4bEDz4qsHurOEkgMPmZobZjQXCNoElYx1XkCRvINtvzuvT8lxPi5W5gJD2g0XaDpeYaYbIvDmx6yhdPgSgyiRWq1fG0iWtADPE08i6ZEwJnmtMpPKay1hWYt9F9nAObBa5u4IIc1zT7AytJnfEBxlQYuKTX09DdI+qo0tIqioJsDEARs83WazPB1KLyys1hJ0ukOa4G2wcwwPT0VClVIuAJBkftKqnpfxjA14LA4MqAOpgmTp20kjmCC0+it5ZjRTId5rmHCLaSOszMz9lPjcE00IDiSHa6RnyPY5o8Sm0TZwhrtr+YdECpvMfn+nvYpvwnyvXMgxusgMIBEP0GYdsCRy5ojnlcGJadWwu1xn32t+cLzLhzOCxwgkGTItBBgRfr+y1NbMNbHElvKHGxbvYgBcV49Z7dU5N46Bc5Y0VHNDSG9Du082kdlQojQTBsfyRDG6nHWWtgkiW3bF5B7mCUCxlQt223B5/wAsu3DLz1yZT1Xzil5mvHO3umYbEPbsPLN+/JPOI1tLTuLj9Vpcvy1lSgCRed7WPOwUufPp/bXivDj28bfh/hvxKA8UtY1zQYbpJGxu48+wRbG5RVrUC3DFlJgBaH7vLRuGgbTG6yOZZjXo4SiwAlxGkWGmY3J2VnIMxxtGmGVGVnAzDmFjmwf7IP0i64v5rlNybdd45PLdNBl2QUMFh9IGqrVF3G57klRqV9Z7/M+xgCJmANhKYAnxnm6jnZvUStKT11oSIU80MlDEITWfdF8UEIrMuubXqShikGxrZRrEtQzENVMDAdRicymrFSndTYehK6dtpX0pIy3L+ySA9Xq4KdKild1LpWOJSBUepIFAE4K7KhDk7WiB5K4SmalwuQZ0lCuKcOKuHIg6mwQQJloIJb2Nt/Uc0Rc5cw9cNcJ2NiOxR+es8cxeMqYR9KrS1scJa8uEtqCm8im4g9hB9N7qxW4lxGJ81R4A84imdAIe6S0383ID0XOMaJp1KsGW+YX92zHsDPVZnKHnXphxEzpH3MdYVbjLdjhfxczKmwgAGYcNosDY/mEINHSSAdrG33RHO8O8VXONgHhhI2ExF+oEW7IZUJDje0kT6WQ0e30VwWIFSiaZ1a6Z1Nd0Zf7tc7/27Ic76rWDrmLwZIda0wZV7hrA68VRplzYe8AzMRBLgY7AqfirLTQrvphoBadQAIMg2PwRMf5J/wASzmgmg0tM3hHsJibjdxgwO3Q9lLwnFR7aTxLXdpmGuhh+T8+is5nl3hOBa0iCGmYMm8i3oduUKe5boEvigtDYcPMHXBDmxvtyt/IQjiPCFul4kh1iYNnxLhPPeQf2RCnXLNDnAlrXbHqCJAva0QUZ4mw9P8OatE2NjcbGNJe0Czo5iELetg63HmzHw4fBvvNp7I7kWcPpEsmJsUBrRKuuZJa8f3AB3qnykssLjdXbbYKoyrVb+KJexv0XAA9Vv8MaZaPD06eUXC8py15qSzYAc/3WpyTFtw7tFSvM/SIJbytK4uOSbjp5Lv1ry1cDE5jgRITwqJONauPCkaFyoFLPEtgdXCHVmItVpqlWprnuKegrEU0IxNNaKrSQnFUrpZ5WBTSujGWYEnkm4fCSVpctwsBdOJ5ETcH2SRfwElTqZelKVFqSLlcUmpIOUOpLUgycOXQ5Vw9OD1gT6lwuUOtcL1mde9Q+JBmxi9/Vce9F8zyUvY2thxLXNBLJuDF4nf0WBiaORU8Xi6jKuotc4Nm0f1aLvcmWyO4lYfCcBY+oyvUoAOOHqvpOaDpe80gdT6c2N7RMm69q4Xy8Emo7ymnVaXtIlxc1jmtB6D+pM9uiL1aTaNPEtY4B1Rz6hFjoNRsTHMFwcfUlVuWsSyW14DnWTvw+WUziiW131S6kwOa4kOALnVZvMD2ss7kuU18RWp0adN5fUc3SCCG+YSHkxAbF56L13EZjhKJq0fBqYvz0XmpiHs16Ya0BjdOwL3Hp5zdX8ZxvUbpr08K1tMMhjwC8WtoDWwQfqv0Ri3TJHknBrcDllWo9g/EVWNdWB0v8Pw3lzRTm0gGbmCQF5nxc95ex7w8O84OvTqJ1zJLbTBGy2nD/ABPXxNV78RLm6CWwWsDQ6oGw5oIJsXGD0HVYfirE+I9l/q1u3J8rqh0Ok7y2DYAX57psdyepck1fuwvLs1dQcS0xI36HqFfwmNe7UHODpvc/VcQR/kJn0n0IKvTH8lS0aRF2kwPX5nkp/AHsRVDmmCTLRafNyn4JQvE4otBYCYI63B5tPoeRCruryL89/XqqeMef2JuflbQ7R13zt/sRyKtYSuQASJAMdfkdENJlXaFNxbae9tiEdleh8Oim4SGSTvqMD4F3e6N1ab9QPh0C3aSGN+QCsXwnmLaTxrDb26e991tuKalOrSaAHGR3lvdcOuvI697waDBU4GwHpsrMLG8GcRz/APXrEBwswmRrHT1W0hWsRcXHJ+lNIS2NpC5qhqUlahcLVPLELA2rRshtTDXR17FCaCn0LoPw2FRjC04TaVJXaVNXxh3dKSk0JJmUda4XqHUuFyqCbWueIoC9Ruesy0Kid4ipB674iDLniLhqKr4i46qgyV9RG8hzSq2lVDWGoGAOa0dSYLO03M8oKzL6imo13ijWbSP9RwaW3I+l3muL/SXH2TYfQonm2dYktcHPw+GaQWyXa3O1aREMIAdIMEE7oBSxP42rUfRqa6mkMc9/1aWGHN8BpGkTJki6wGd4+qKriaro1HTqb5ZmYDXTEEfZCqWbVWkupv0ulxJZLbuvaPpA5RER6RfyfjfyZa88bmtw9VIa6o2q5jWmjUFF4LyxpkadbZcyINvtBQXiOkygSwVHHRoIovY9zwS3UHhwAYPqOxPO6z+MzrFVtDa1d5aHDzTpjUGtLnFo2gX9SqlMgGA5tnEc9Ntrjkev/KF0E5Mv9E6vGVd4LdcEky4NDbGZbAERc33Q9+Oc13iB8kgj6R5baWgB1tum0KKqW7kR+/RU3OkobC236maC4iEdw9OGaCN4PW/UdLIXhKMwJH6+sLRYjAFtEVG6ueqRG2xHX0hJlZBkB8VhgJI5d/sqbsLqFh91ZrBzoLiWg7OJ6ch1VLD4jQTJJvzH5f8AK0rWLmD4fdUBIIAG5kflz9l3/wCNfSdLS79+ysYXFMLfKYPSHB0diJbz6Soc0xMABhMc5JPTmQEQSYjLyfPAbEbmJ7Cd9kWyHM2AeGWGTu+QdP6uQXBsAYXEwB0g78rqLDYxrHSGt33Agj7fohcZYMuhjMsHFTUCBzBEtuPyKMZHxXVpuDarnOGx3PxKoDM21AJg95gqKsWTqJnsREgcpF0P+s9MoZ0HND4Ok7K3RzBjtiFgMszqi1uzuzJJaO8oiymXhukkuqEA8mtvLo6wPZLZBlrcaVzSsPU4rfhq7qdQFzQYHWP1RV/HVD/TU+El48h7RofDS8JZ1nHOHO7ag9Qp6PGuEO7i31BU/wCPL/G3GgZTVimxBqfE+EIkVmKvjONcOweQ6z2T443/AAdxpfDSWBfx7UmzGxykpKn8eX+B3xG9S4Sog5d1Kmg2kJUblzUmkpdMRcuF6aSmEraZJrTXPUTnqJ9RDTJXVE1lYjYkeirOqLgqLaZFnuU08SyNDRVsNcxPryn1WMocKYov0tpxcXJAb6zz9lvWPRXK/qB6IzK/G085zThCrT1NGmoWCXBsh0RchvMBZes0tmIH879oXrud4trcQHhxDp2iDHXus7xXkPjEVqIaC7dosCbmR6hMV5yZO6lpCERr5U6nq1biLc/4FFhcM51wDHOLx3W3I2qvZK0eIC8gN7gkT7ArW/i6VcimXwyD5WzpDju5rAN+5WewLS0aokR1IEjbYg81S/HObUaW+WDO/fkUmU7HnibOcDpMMuJtO8d7oFicIRuTPeAAP1XoApsrCSS9xG1wCd7v/ZZziDCeGdThpG2kNsPcm6lhye6Plh5tmGP0739F2k4Fwn+fCbViZAPrEfZW8JRIGowJ6rpREnU206QdLiTsOQ+fdDC5o339f2VrEVXFm46WG47lCNaEaidXEhtm7dJUuGrazDj/ADoEGAJRnCVXBgADb/dC1otYVpfUbTZO/KfuV6xkGAa0CdRhscoHYLz/AIWYGvkh0xeB1WrxWcwNPmgxDG7x3I2CllfTyIeNalICGNaHHpyHUlYUu021StLxJXIbZpaTciQfSVj68g3A9VfjvieSV9cjmU7xpHJUTW5KVtMxMp9lPNfrZJuL5KK5soXEjePlDYiH4ldQzxB3SR2D2VlRP1qg2opRUR6jta1ppeodabrQ6ttO56ic9MLk0hbqPYn1FXqVVK6mU0YaUOrbV9alptV2hggrtPChC4ttUo0kQpsIbLYlWKOGCs/h7Wsk66NtksfhmBxqPu4gxsI73n8lRwGYtc14E6hM6RMADcH22Cn4lw+h0EucTYXtHT/dAqL/AAn6gABBnp3aO3L3VMsfNhL+BWZYlznEkk3Jn5gfeFJhmmmdbDa/e9t/uFdzGg13mbFwD7kyUKdVIIOw5t9Sp6HehOtUYJDJvyHI2I9pn4QfEXI+mxNv0n3UjcQACLRFj/P5ZRV6oJmJGx+P2Wk02xTJ8WGuggxYtJuI/wBLgRJvzlXOLqOtjXeGJj6gZB6GNQkR2WewWOLfLfcz0jmCos4xRfAl8AWBOsD0J5Ln/jveVbvOugc73+UQpxpF3HoLx8odBVyk+YEhdFRhmPrGR6clR1IhjGW7jdD29FoFWKQi6KYFmoibjrNghVGZi1lo8rewA6gbixERPeUuQwXwoNISHjTFwLolgg1wkQBzcR+pgIbRrOLQ1hg9RyHcEfqu5sHU6MOc0k8z9RPTf8lPWzhOdZmPELWlrhtYWEIcXalG7CWl8tnYwQumiQBBn7roxmolVmhhWkXPm+0IjlWCBdpLtMD6jcfbZC8K6DDkTbXLRbTB5b/IQoxDmWCYLipqPabIT4e/NGqNMVXaTUFMH/GQheLoaHEaie/VGBVB1IdCkrF+UrqYHpzFNTaSjTcnhTMy+OS6dJdgUUiuikjpwChfhYS2DsLFJSNoq8KCmZRSjsPbh1I2gAiPgpjsOloqjQrFJikp4ZXKWHS0TKTVbYxPp0VYbTS00ZTirLy5uprNThccoPUlebYiq5pcK0anQBysI2C9zfSkQvOONMgJcH0aRnm4kku9AdvZNhfwL4wtPMtALCJk/A6QuYg/fSY7Db81JisKCyWzqBOrr39hG6FU6kO89/2WuOmmWz64i3IyVXDjEfzZWqzdRmwbHtzSw+kjoBA9SZ2U7TSKbqBbEzeY6eiiLp/n2RvFtDmkT/8AnsBsdR3CEPYRJG38lLKaxUcIP72U1AR6pV29gm07FG+wom6nqHMyLEfqhL6JaYNvVF8NRkTeeX6pua4YAB3P2/JLLqms3AmLhGsBW0uBkOnqPugr3WCIZY8dYTWFlasY46SXFs8tGm59TcIHmWPdrl4J0mQJUBeS6BJA7ptf6r/7oYyQb67mGZMrRDXTtHJFsly55bqcQ1vQi6r5fimsOoNaTyBGyK4rNS8eYCI2H5hGS/jbn6G5rSDXHTv1t+iQzZmlrfCbq5kkx67qpXALvLKr1qZG/wCSfRduYnGjVYt9imVcQD3VLEsEzAU1HDyOa3wHdfdJcOFPVJDY6fT/AIYUb2BdSXTUFaoxQOorqSDGfh1IyguJJadOKCRw6SSUTm0FI1iSSUYkaFICkklpiKp5jh9bC2Ykb2P2ISSSBXiedYEUajzLyyYklok+jRsgWJol3mIiT/zt6hJJdBY7Rd9QPomCmQRG2/xf9l1JSy+qRdw1K57gfaAFDUw13EHbVPeLFdSUbfVJ8U8UxobBEEdOfSUOZvdcST4ky+tHktW+nS0yLT1n/n5SzN7DLQ0gHa9gedkkkt+m/GdqUyDClwphwI3XUk9vhP1uMqyRr6fiOdciRv8AdZ/NGAPhvyd0klLjttp8p4oB8FXKdTmupLoiVIGUytSPVJJFgututDhsu00tRtO2ySSXI0VjhD1CSSSUdP/Z",
    aiAnalysis: {
        diseaseName: "Rabies",
        host: "All Mammals",
        why: "Viral disease transmitted via bites.",
        symptoms: ["Aggression", "Foaming", "Hydrophobia"],
        emergency: "Critical (Public Health Risk)",
        action: "100% fatal once symptoms appear. Isolate.",
        prevention: "Prevention through vaccination only"
    }
  },
  {
    id: 4,
    reporter: "Ishwari",
    location: "Meera Colony, Vishrambag, Sangli, Sangli Miraj Kupwad, Maharashtra 416415",
    disease: "Leptospirosis",
    urgency: "High",
    time: "6 hours ago",
    distance: "5.0 km away",
    // image: "https://images.unsplash.com/photo-1663380674985-2d56a1dd5ebb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBsYXlpbmclMjBkb3duJTIwc2FkfGVufDF8fHx8MTc2OTg0OTc5MXww&ixlib=rb-4.1.0&q=80&w=400",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4mcPAIKQdt1iaoBTBKgj3fVRYvx8O_tRFcw&s",
    aiAnalysis: {
        diseaseName: "Leptospirosis",
        host: "Dog",
        why: "Bacterial infection from contaminated water.",
        symptoms: ["Fever", "Vomiting", "Organ failure"],
        emergency: "High",
        action: "Treated with antibiotics and supportive care",
        prevention: "Preventable via vaccination"
    }
  }
];

// ----------------------------------------------------------------------
// COMPONENTS
// ----------------------------------------------------------------------

export function NGOFlow({ onLogout }: NGOFlowProps) {
  const [selectedCase, setSelectedCase] = useState<typeof CASES[0] | null>(null);

  if (selectedCase) {
      return <CaseDetailView kase={selectedCase} onBack={() => setSelectedCase(null)} />;
  }

  return (
    <div className="flex-1 flex flex-col bg-slate-50 relative h-full">
        {/* Header */}
        <div className="bg-white px-6 py-5 border-b border-slate-200 flex justify-between items-start sticky top-0 z-10">
            <div>
                <h1 className="text-xl font-bold text-slate-900">NGO Admin Dashboard</h1>
                <div className="flex items-center gap-1 text-xs text-slate-500 mt-1 font-medium">
                    <MapPin className="w-3 h-3 text-teal-600" />
                    Sangli–Miraj, Maharashtra
                </div>
            </div>
            <button onClick={onLogout} className="text-xs font-medium text-slate-400 hover:text-slate-600">
                Logout
            </button>
        </div>

        {/* Filters */}
        <div className="px-4 py-3 bg-white border-b border-slate-100 flex gap-2 overflow-x-auto no-scrollbar">
            <span className="px-3 py-1.5 rounded-full bg-slate-900 text-white text-xs font-medium shrink-0">All Cases</span>
            <span className="px-3 py-1.5 rounded-full bg-red-50 text-red-700 border border-red-100 text-xs font-medium shrink-0 flex items-center gap-1">
                Critical
            </span>
            <span className="px-3 py-1.5 rounded-full bg-orange-50 text-orange-700 border border-orange-100 text-xs font-medium shrink-0">
                High
            </span>
            <span className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-600 text-xs font-medium shrink-0">
                Medium
            </span>
        </div>

        {/* Case List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {CASES.map((item) => (
                <div 
                    key={item.id}
                    onClick={() => setSelectedCase(item)}
                    className="bg-white rounded-xl border border-slate-200 p-3 flex gap-3 active:scale-[0.99] transition-transform shadow-sm"
                >
                    <div className="relative w-24 h-24 shrink-0">
                        <img src={item.image} className="w-full h-full object-cover rounded-lg bg-slate-100" />
                        {item.urgency === "Critical" && (
                            <span className="absolute -top-1 -left-1 px-1.5 py-0.5 bg-red-600 text-white text-[9px] font-bold uppercase rounded border border-white">
                                Critical
                            </span>
                        )}
                         {item.urgency === "High" && (
                            <span className="absolute -top-1 -left-1 px-1.5 py-0.5 bg-orange-500 text-white text-[9px] font-bold uppercase rounded border border-white">
                                High
                            </span>
                        )}
                    </div>
                    
                    <div className="flex-1 flex flex-col justify-between py-0.5">
                        <div>
                            <div className="flex justify-between items-start mb-1">
                                <h3 className="font-bold text-slate-800 text-sm leading-tight line-clamp-1">{item.disease}</h3>
                            </div>
                             <div className="flex items-center gap-2 text-[10px] text-slate-500 mb-2">
                                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {item.time}</span>
                                <span className="w-1 h-1 rounded-full bg-slate-300" />
                                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {item.distance}</span>
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-2 pt-2 border-t border-slate-50">
                             <div className="w-5 h-5 rounded-full bg-teal-50 flex items-center justify-center text-[10px] font-bold text-teal-700">
                                {item.reporter.charAt(0)}
                            </div>
                            <span className="text-xs text-slate-600 font-medium">{item.reporter}</span>
                        </div>
                    </div>
                    <div className="flex items-center justify-center pl-1">
                        <ChevronRight className="w-5 h-5 text-slate-300" />
                    </div>
                </div>
            ))}
        </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// DETAIL VIEW COMPONENT
// ----------------------------------------------------------------------

type CaseStatus = "NEW" | "ACCEPTED" | "IN_PROGRESS" | "RESOLVED";

function CaseDetailView({ kase, onBack }: { kase: typeof CASES[0], onBack: () => void }) {
    const [status, setStatus] = useState<CaseStatus>("NEW");
    const [assignedResponder, setAssignedResponder] = useState<string | null>(null);
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [tempResponder, setTempResponder] = useState("NGO Volunteer – Ramesh");

    const handleAccept = () => setStatus("ACCEPTED");
    const handleAssign = () => setShowAssignModal(true);
    const handleConfirmAssign = () => {
        setAssignedResponder(tempResponder);
        setShowAssignModal(false);
    };
    const handleInProgress = () => setStatus("IN_PROGRESS");
    const handleResolve = () => setStatus("RESOLVED");

    return (
        <div className="flex-1 flex flex-col bg-slate-50 relative h-full">
            {/* Header */}
            <div className="bg-white px-4 py-3 border-b border-slate-200 flex items-center gap-3 sticky top-0 z-20 shadow-sm">
                <button onClick={onBack} className="p-1 -ml-1 hover:bg-slate-100 rounded-full">
                    <ArrowLeft className="w-5 h-5 text-slate-600" />
                </button>
                <div className="flex-1 font-bold text-slate-800 text-sm">Case Details</div>
                <div className="text-[10px] font-bold px-2 py-1 rounded bg-slate-100 text-slate-600 uppercase tracking-wide">
                    {status.replace("_", " ")}
                </div>
            </div>
            <div className="flex-1 overflow-y-auto pb-32">
                {/* Hero Image */}
                <div className="w-full aspect-video bg-slate-200 relative">
                    <img src={kase.image} className="w-full h-full object-cover" />
                    <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-4 pt-12">
                        <div className="flex items-center gap-2 mb-1">
                             <span className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded text-white ${kase.urgency === 'Critical' ? 'bg-red-600' : 'bg-orange-500'}`}>
                                {kase.urgency}
                             </span>
                        </div>
                        <h2 className="text-white text-xl font-bold">{kase.disease}</h2>
                    </div>
                </div>
                <div className="p-5 space-y-6">
                    {/* Reporter Card - Hidden if NEW */}
                    <AnimatePresence>
                    {status !== "NEW" && (
                        <motion.div 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            className="overflow-hidden"
                        >
                            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-4">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-bold text-sm">
                                        {kase.reporter.charAt(0)}
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-slate-800 text-sm">{kase.reporter}</h4>
                                        <p className="text-xs text-slate-500 italic mt-0.5">"Animal seems in pain, unable to walk."</p>
                                        <div className="flex gap-2 mt-3">
                                            <button className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50">
                                                <Phone className="w-3 h-3" /> Call
                                            </button>
                                            <button className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50">
                                                <MessageSquare className="w-3 h-3" /> Message
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
                                    <Clock className="w-3.5 h-3.5" />
                                    <span>{kase.time}</span>
                                </div>
                            </div>

                            {/* Map Section */}
                            <div className="bg-white p-1 rounded-xl border border-slate-200 shadow-sm overflow-hidden mb-2 relative group">
                                <div className="absolute top-2 left-2 z-10 bg-white/90 backdrop-blur px-2 py-1 rounded text-[10px] font-bold text-slate-700 shadow-sm border border-slate-200">
                                    Reported Animal Location
                                </div>
                                <img 
                                    src="https://images.unsplash.com/photo-1577086664693-894553052526?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb29nbGUlMjBtYXBzJTIwdmlldyUyMHNhbmdsaSUyMG1haGFyYXNodHJhfGVufDF8fHx8MTc2OTg1MDgxNHww&ixlib=rb-4.1.0&q=80&w=600"
                                    className="w-full h-32 object-cover rounded-lg opacity-80"
                                />
                                <div className="absolute inset-0 flex items-center justify-center pb-2">
                                     <MapPin className="w-8 h-8 text-red-600 drop-shadow-md fill-red-600" />
                                </div>
                            </div>
                        </motion.div>
                    )}
                    </AnimatePresence>

                    {/* Assigned Responder Info */}
                    {assignedResponder && (
                        <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-3 flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center">
                                <User className="w-4 h-4 text-indigo-700" />
                            </div>
                            <div>
                                <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-wide">Responder Assigned</div>
                                <div className="text-xs font-bold text-indigo-900">{assignedResponder}</div>
                            </div>
                        </div>
                    )}

                    {/* AI Analysis Section */}
                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="p-4 border-b border-slate-100 bg-teal-50/30 flex items-center gap-2">
                            <Stethoscope className="w-4 h-4 text-teal-600" />
                            <h2 className="font-bold text-teal-900 text-sm uppercase tracking-wide">AI Visual Triage Summary</h2>
                        </div>
                        
                        <div className="p-4 space-y-5">
                            {/* Disease & Host */}
                            <div className="flex justify-between">
                                <div>
                                    <div className="text-[10px] text-slate-400 font-bold uppercase">Condition Detected</div>
                                    <div className="text-sm font-bold text-slate-900">{kase.aiAnalysis.diseaseName}</div>
                                </div>
                                <div className="text-right">
                                    <div className="text-[10px] text-slate-400 font-bold uppercase">Primary Host</div>
                                    <div className="text-sm font-medium text-slate-700">{kase.aiAnalysis.host}</div>
                                </div>
                            </div>

                            {/* Why & Symptoms */}
                            <div className="space-y-3">
                                <div>
                                    <div className="text-xs font-bold text-slate-700 mb-1">Why it Happens</div>
                                    <p className="text-xs text-slate-600 leading-relaxed">{kase.aiAnalysis.why}</p>
                                </div>
                                <div>
                                    <div className="text-xs font-bold text-slate-700 mb-2">Key Symptoms</div>
                                    <div className="flex flex-wrap gap-2">
                                        {kase.aiAnalysis.symptoms.map(s => (
                                            <span key={s} className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] font-medium rounded border border-slate-200">
                                                {s}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Emergency & Action */}
                            <div className="bg-amber-50 p-3 rounded-lg border border-amber-100 space-y-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-xs font-bold text-amber-800">Emergency Level</span>
                                    <span className={`text-xs font-bold px-2 py-0.5 rounded ${kase.urgency === 'Critical' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'}`}>
                                        {kase.aiAnalysis.emergency}
                                    </span>
                                </div>
                                <div className="pt-2 border-t border-amber-100">
                                    <div className="text-xs font-bold text-amber-800 mb-1">Recommended Action</div>
                                    <p className="text-xs text-amber-700 leading-relaxed">{kase.aiAnalysis.action}</p>
                                </div>
                            </div>
                        </div>

                        {/* Disclaimer */}
                        <div className="bg-slate-50 border-t border-slate-100 p-3 flex gap-3">
                            <ShieldCheck className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                            <p className="text-[10px] text-slate-400 leading-relaxed font-medium">
                                This AI assessment supports prioritization only and does not constitute a medical diagnosis. Final evaluation is done by licensed professionals.
                            </p>
                        </div>
                    </div>

                    {/* Resolved Note */}
                    {status === "RESOLVED" && (
                        <div className="bg-green-50 border border-green-100 rounded-xl p-4 flex gap-3 items-center">
                            <CheckCircle className="w-6 h-6 text-green-600" />
                            <div>
                                <div className="text-sm font-bold text-green-900">Case Resolved</div>
                                <p className="text-xs text-green-700">Case successfully resolved and closed.</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Bottom Actions */}
            <div className="absolute bottom-0 left-0 w-full p-4 bg-white border-t border-slate-200 z-20 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] space-y-3">
                
                {status === "NEW" && (
                    <button 
                        onClick={handleAccept}
                        className="w-full py-4 rounded-xl font-bold text-white bg-slate-900 hover:bg-slate-800 shadow-md active:scale-[0.98] transition-all"
                    >
                        Accept Case
                    </button>
                )}

                {status === "ACCEPTED" && (
                     <div className="grid grid-cols-1 gap-3">
                        <button 
                            onClick={handleAssign}
                            disabled={!!assignedResponder}
                            className={`w-full py-3.5 rounded-xl font-bold border transition-all ${assignedResponder ? 'bg-slate-50 text-slate-400 border-slate-200' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50 active:scale-[0.98]'}`}
                        >
                            {assignedResponder ? 'Responder Assigned' : 'Assign Responder'}
                        </button>
                        <button 
                            onClick={handleInProgress}
                            className="w-full py-3.5 rounded-xl font-bold text-white bg-teal-600 hover:bg-teal-700 shadow-md active:scale-[0.98] transition-all"
                        >
                            Mark In Progress
                        </button>
                    </div>
                )}

                {status === "IN_PROGRESS" && (
                    <div className="flex gap-3">
                         <button 
                            disabled
                            className="flex-1 py-3.5 rounded-xl font-bold text-slate-400 bg-slate-100 border border-slate-200"
                        >
                            Assign
                        </button>
                        <button 
                            onClick={handleResolve}
                            className="flex-[2] py-3.5 rounded-xl font-bold text-white bg-green-600 hover:bg-green-700 shadow-md active:scale-[0.98] transition-all"
                        >
                            Mark Resolved
                        </button>
                    </div>
                )}

                {status === "RESOLVED" && (
                     <button 
                        disabled
                        className="w-full py-3.5 rounded-xl font-bold text-slate-400 bg-slate-100 border border-slate-200 flex items-center justify-center gap-2"
                    >
                        <Check className="w-4 h-4" /> Action Locked
                    </button>
                )}
            </div>

            {/* Assign Responder Modal */}
            <AnimatePresence>
                {showAssignModal && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4"
                    >
                        <motion.div 
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "100%" }}
                            className="bg-white w-full sm:max-w-sm rounded-t-2xl sm:rounded-2xl p-6 shadow-2xl"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-lg font-bold text-slate-900">Assign Responder</h3>
                                <button onClick={() => setShowAssignModal(false)} className="p-1 hover:bg-slate-100 rounded-full">
                                    <X className="w-5 h-5 text-slate-500" />
                                </button>
                            </div>

                            <div className="space-y-4 mb-8">
                                <div>
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2 block">Select Personnel</label>
                                    <div className="space-y-2">
                                        <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl has-[:checked]:border-teal-500 has-[:checked]:bg-teal-50 transition-all cursor-pointer">
                                            <input 
                                                type="radio" 
                                                name="responder" 
                                                className="w-4 h-4 text-teal-600 accent-teal-600" 
                                                checked={tempResponder === "NGO Volunteer – Ramesh"}
                                                onChange={() => setTempResponder("NGO Volunteer – Ramesh")}
                                            />
                                            <div className="flex-1">
                                                <div className="font-bold text-slate-800 text-sm">Ramesh (NGO Volunteer)</div>
                                                <div className="text-[10px] text-slate-500">Available • 1.2km away</div>
                                            </div>
                                        </label>

                                        <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl has-[:checked]:border-teal-500 has-[:checked]:bg-teal-50 transition-all cursor-pointer">
                                            <input 
                                                type="radio" 
                                                name="responder" 
                                                className="w-4 h-4 text-teal-600 accent-teal-600" 
                                                checked={tempResponder === "Vet Assistant – Dr. Kulkarni"}
                                                onChange={() => setTempResponder("Vet Assistant – Dr. Kulkarni")}
                                            />
                                            <div className="flex-1">
                                                <div className="font-bold text-slate-800 text-sm">Dr. Kulkarni (Vet Assistant)</div>
                                                <div className="text-[10px] text-slate-500">Busy • 4.5km away</div>
                                            </div>
                                        </label>
                                    </div>
                                </div>
                            </div>

                            <button 
                                onClick={handleConfirmAssign}
                                className="w-full py-4 rounded-xl font-bold text-white bg-teal-600 hover:bg-teal-700 shadow-lg active:scale-[0.98] transition-all"
                            >
                                Confirm Assignment
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
