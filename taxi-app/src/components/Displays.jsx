import img1 from '../assets/images/image.png';
import img2 from '../assets/images/image copy.png';
import img3 from '../assets/images/image copy 2.png';
import img4 from '../assets/images/image copy 3.png';
import img5 from '../assets/images/image copy 4.png';
import img6 from '../assets/images/image copy 5.png';
import img7 from '../assets/images/image copy 6.png';
import img8 from '../assets/images/image copy 7.png';
import img9 from '../assets/images/image copy 8.png';
import img10 from '../assets/images/image copy 9.png';
import img11 from '../assets/images/image copy 10.png';

const images = [



    {
        id:1,
        image: img1,
    },
    {
        id:2,
        image: img2,
    },
    {
        id:3,
        image: img3,
    },
    {
        id:4,
        image: img4,
    },
    {
        id:5,
        image: img5,
    },
    {
        id:6,
        image: img6,
    },
    {
        id:7,
        image: img7,
    },
    {
        id:8,
        image: img8,
    },
    {
        id:9,
        image: img9,
    },
    {
        id:10,
        image: img10,
    },
    {
        id:11,
        image: img11,
    },
]



export const Displays = () => {

    return <section className="flex flex-col justify-center">
        {/* Title*/}
        <div className="flex justify-center text-2xl italic font-bold my-10">
        Recent Cuts...
        </div>

        {/*Displays*/}
        <div className=" my-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto border rounded-4xl border-4 overflow-hidden gap-2 bg-red-400">
        {images.map((image, key) => (
            <div key={key} className='card-hover border rounded-xl overflow-hidden'>
            <img src={image.image} alt="" />
            </div>
        ))}
        </div>
    </section>
}