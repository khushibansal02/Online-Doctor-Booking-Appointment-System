import validator from 'validator'
import bcrypt from 'bcrypt'
import userModel from '../models/userModel.js'
import jwt from 'jsonwebtoken'
import { v2 as cloudinary } from 'cloudinary'
import doctorModel from '../models/doctorModel.js'
import appointmentModel from '../models/appointmentModel.js'

/* ================= REGISTER ================= */
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body

    if (!name || !email || !password) {
      return res.json({ success: false, message: "Missing details" })
    }

    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Enter a valid email" })
    }

    if (password.length < 8) {
      return res.json({ success: false, message: "Enter a strong password" })
    }

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    const user = await userModel.create({
      name,
      email,
      password: hashedPassword
    })

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)

    res.json({ success: true, token })
  } catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })
  }
}

/* ================= LOGIN ================= */
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await userModel.findOne({ email })
    if (!user) {
      return res.json({ success: false, message: "User not exist" })
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.json({ success: false, message: "Invalid credentials" })
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)
    res.json({ success: true, token })
  } catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })
  }
}

/* ================= PROFILE ================= */
const getProfile = async (req, res) => {
  try {
    const userData = await userModel
      .findById(req.userId)
      .select("-password");

    res.json({ success: true, userData });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* ================= UPDATE PROFILE ================= */
const updateProfile = async (req, res) => {
  try {
    const authHeader = req.headers.authorization
if (!authHeader) {
  return res.json({ success: false, message: "No token provided" })
}

const token = authHeader.split(" ")[1]
const decoded = jwt.verify(token, process.env.JWT_SECRET)

    const { name, phone, address, dob, gender } = req.body
    const imageFile = req.file

    await userModel.findByIdAndUpdate(decoded.id, {
      name,
      phone,
      address: JSON.parse(address),
      dob,
      gender
    })

    if (imageFile) {
      const upload = await cloudinary.uploader.upload(imageFile.path)
      await userModel.findByIdAndUpdate(decoded.id, {
        image: upload.secure_url
      })
    }

    res.json({ success: true, message: "Profile updated" })
  } catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })
  }
}

/* ================= BOOK APPOINTMENT ================= */
const bookAppointment = async (req, res) => {
  try {
    const userId = req.userId;
    console.log("USER ID 👉", req.userId);
    const { docId, slotDate, slotTime } = req.body;

    const docData = await doctorModel.findById(docId);

    if (!docData.available) {
      return res.json({ success: false, message: "Doctor not available" });
    }

    let slots_booked = docData.slots_booked || {};

    if (slots_booked[slotDate]?.includes(slotTime)) {
      return res.json({ success: false, message: "Slot not available" });
    }

    slots_booked[slotDate] = [...(slots_booked[slotDate] || []), slotTime];

    const userData = await userModel.findById(userId).select("-password");
    delete docData.slots_booked;

    await appointmentModel.create({
      userId,
      docId,
      userData,
      docData,
      amount: docData.fees,
      slotDate,
      slotTime,
      date: Date.now(),
    });

    await doctorModel.findByIdAndUpdate(docId, { slots_booked });

    res.json({ success: true, message: "Appointment booked" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
// const bookAppointment = async (req, res) => {
//   try {
//     const userId = req.userId;
//     const { docId, slotDate, slotTime } = req.body;

//     const docData = await doctorModel.findById(docId);

//     if (!docData.available) {
//       return res.json({ success: false, message: "Doctor not available" });
//     }

//     let slots_booked = docData.slots_booked || {};

//     if (slots_booked[slotDate]?.includes(slotTime)) {
//       return res.json({ success: false, message: "Slot not available" });
//     }

//     slots_booked[slotDate] = [...(slots_booked[slotDate] || []), slotTime];

//     const userData = await userModel.findById(userId).select("-password");
//     delete docData.slots_booked;

//     await appointmentModel.create({
//       userId,
//       docId,
//       userData,
//       docData,
//       amount: docData.fees,
//       slotDate,
//       slotTime,
//       date: Date.now(),
//     });

//     await doctorModel.findByIdAndUpdate(docId, { slots_booked });

//     res.json({ success: true, message: "Appointment booked" });
//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };

/* ================= LIST APPOINTMENTS ================= */
const listAppointment = async (req, res) => {
  try {
    const userId = req.userId;

    const appointments = await appointmentModel.find({ userId  , cancelled: false });

    res.json({ success: true, appointments });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
/* ================= CANCEL APPOINTMENT ================= */
const cancelAppointment = async (req, res) => {
  try {
    const userId = req.userId;
    const { appointmentId } = req.body;

    const appointmentData = await appointmentModel.findById(appointmentId);

    if (appointmentData.userId.toString() !== userId) {
      return res.json({ success: false, message: "Unauthorized" });
    }

    await appointmentModel.findByIdAndUpdate(appointmentId, {
      cancelled: true,
    });

    const { docId, slotDate, slotTime } = appointmentData;
    const doctorData = await doctorModel.findById(docId);

    doctorData.slots_booked[slotDate] =
      doctorData.slots_booked[slotDate].filter((t) => t !== slotTime);

    await doctorModel.findByIdAndUpdate(docId, {
      slots_booked: doctorData.slots_booked,
    });

    res.json({ success: true, message: "Appointment cancelled" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
}; 
export {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  bookAppointment,
  listAppointment,
  cancelAppointment
}
