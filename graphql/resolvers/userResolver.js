const bcrypt = require('bcryptjs');

const User = require('../../Model/userSchema.js')
const { createToken } = require('../../utils/auth.js');

 const userResolvers = {
  Query: {
    me: (parent, args, context) => {
  
      if (!context.user) return null;
      
      return User.findById(context.user.id);
    },
  },
  Mutation: {
    signup: async (parent, { email, password }) => {
       const existingUser = await User.findOne({ email });
      if (existingUser) {
        throw new Error('User already exists');
      }
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = new User({ email,password: hashedPassword });
      await user.save(); 

      const token = createToken(user);
      return { token, user };
    },
    login: async (parent, { email, password }) => {
      const user = await User.findOne({ email });
      if (!user) {
        throw new Error('Invalid credentials (email)');
      }
    const matchPassword=await bcrypt.compare(password,user.password);
      if (!matchPassword) {
        throw new Error('Invalid credentials (password)');
      }

   

      const token = createToken(user);
      return { token, user };
    },
  },
};

module.exports = { userResolvers };