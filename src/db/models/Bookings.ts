import { DataTypes, Model } from "sequelize";
import { sequelize } from "../../config/db";


  class Bookings extends Model {}

  Bookings.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },

      public_id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        unique: true,
        allowNull: false,
      },

// i know inhe associations se connect krna h
// but before taking to associations , inhe ek baar yaha bhi likhna hi pdta h ..   
  
       user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      hotel_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      check_in_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },

      check_out_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },

      total_guests: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      booking_amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },

      status: {
        type: DataTypes.ENUM("PENDING", "CONFIRMED", "CANCELLED"),
        allowNull: false,
        defaultValue: "PENDING",
      },
    },
    {
      sequelize,
      timestamps: true,
    }
  );

  export default Bookings