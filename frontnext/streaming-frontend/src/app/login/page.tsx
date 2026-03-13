import Footer from "@/components/Footer";
import Login from "@/components/Login";

const LoginPage = () => {
  return (
    <main className="flex flex-col min-h-screen bg-black">
      <div className="relative flex-grow h-screen">
        <img
          src="/logo.png"
          alt="logo"
          className="w-24 mb-2 absolute top-5 left-32 transform -translate-x-1/2 z-40"
        />
        <img
          src="/Background.png"
          alt="background"
          className="object-cover w-full h-full"
        />
        <div className="absolute inset-0 bg-black opacity-80"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <Login />
        </div>
      </div>
      <Footer />
    </main>
  );
};

export default LoginPage;
