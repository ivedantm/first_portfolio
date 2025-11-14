export const Home = () =>{
    return (
    <section 
        id="home" 
        className="min-h-screen flex items-center justify-center relative "
    >
        <div className="text-center z-10 px-4">
            <h1 className="md:text-4xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent leading-right"> 
                Hi, I am Vedant Mahajan 
            </h1>

            <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto">
                I am a student at Arizona State University in the Barrett Honors College, majoring in 
                Computer Science.
            </p>
        </div>
    </section>
  );
};