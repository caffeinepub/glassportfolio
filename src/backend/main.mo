import Text "mo:core/Text";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";

actor {
  public type ContactMessage = {
    id : Nat;
    name : Text;
    email : Text;
    subject : Text;
    message : Text;
    timestamp : Time.Time;
  };

  public type Project = {
    title : Text;
    description : Text;
    techStack : [Text];
    liveUrl : Text;
    githubUrl : Text;
    featured : Bool;
  };

  public type Testimonial = {
    author : Text;
    role : Text;
    company : Text;
    quote : Text;
    avatar : Text;
    rating : Nat;
  };

  public type BlogPost = {
    title : Text;
    excerpt : Text;
    date : Text;
    readingTime : Int;
    category : Text;
    slug : Text;
  };

  public type Experience = {
    company : Text;
    role : Text;
    startDate : Text;
    endDate : ?Text;
    description : Text;
    technologies : [Text];
  };

  public type Skill = {
    category : Text;
    name : Text;
    proficiency : Nat;
  };

  module ContactMessage {
    public func compare(a : ContactMessage, b : ContactMessage) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  var nextContactId = 1;

  let projects = [
    {
      title = "Portfolio";
      description = "Personal website showcasing my work.";
      techStack = ["Motoko", "React", "TypeScript"];
      liveUrl = "https://portfolio.dfinity.com";
      githubUrl = "https://github.com/username/portfolio";
      featured = true;
    },
    {
      title = "Ecommerce Platform";
      description = "An ecommerce platform for small businesses.";
      techStack = ["Motoko", "Vue.js"];
      liveUrl = "https://ecommerce.dfinity.com";
      githubUrl = "https://github.com/username/ecommerce";
      featured = false;
    },
  ];

  let testimonials = [
    {
      author = "John Doe";
      role = "CEO";
      company = "TechCorp";
      quote = "Fantastic developer! Highly recommend.";
      avatar = "JD";
      rating = 5;
    },
    {
      author = "Jane Smith";
      role = "CTO";
      company = "WebSolutions";
      quote = "Great to work with, delivered on time.";
      avatar = "JS";
      rating = 4;
    },
  ];

  let blogPosts = [
    {
      title = "Getting Started with Motoko";
      excerpt = "Introduction to Motoko for new developers.";
      date = "2023-01-15";
      readingTime = 5;
      category = "Programming";
      slug = "getting-started-motoko";
    },
    {
      title = "Building dApps on ICP";
      excerpt = "A guide to building decentralized applications.";
      date = "2023-02-10";
      readingTime = 8;
      category = "Blockchain";
      slug = "building-dapps-icp";
    },
  ];

  let experiences = [
    {
      company = "TechCorp";
      role = "Full Stack Developer";
      startDate = "2020-01-01";
      endDate = null;
      description = "Developing web applications and services.";
      technologies = ["Motoko", "JavaScript"];
    },
    {
      company = "WebSolutions";
      role = "Frontend Developer";
      startDate = "2018-05-01";
      endDate = ?"2019-12-31";
      description = "Focused on building user interfaces.";
      technologies = ["React", "TypeScript"];
    },
  ];

  let skills = [
    { category = "Programming"; name = "Motoko"; proficiency = 90 },
    { category = "Frontend"; name = "React"; proficiency = 85 },
    { category = "Backend"; name = "Node.js"; proficiency = 80 },
  ];

  var contactMessages : [ContactMessage] = [];

  public shared ({ caller }) func submitContactMessage(name : Text, email : Text, subject : Text, message : Text) : async () {
    let newMessage : ContactMessage = {
      id = nextContactId;
      name;
      email;
      subject;
      message;
      timestamp = Time.now();
    };
    nextContactId += 1;
    contactMessages := contactMessages.concat([newMessage]);
  };

  public shared ({ caller }) func deleteContactMessage(id : Nat) : async () {
    let filteredMessages = contactMessages.filter(func(msg) { msg.id != id });
    if (filteredMessages.size() == contactMessages.size()) {
      Runtime.trap("This contact message does not exist. ");
    };
    contactMessages := filteredMessages;
  };

  public query ({ caller }) func getContactMessages() : async [ContactMessage] {
    contactMessages.sort();
  };

  public query ({ caller }) func getProjects() : async [Project] {
    projects;
  };

  public query ({ caller }) func getTestimonials() : async [Testimonial] {
    testimonials;
  };

  public query ({ caller }) func getBlogPosts() : async [BlogPost] {
    blogPosts;
  };

  public query ({ caller }) func getExperiences() : async [Experience] {
    experiences;
  };

  public query ({ caller }) func getSkills() : async [Skill] {
    skills;
  };
};
