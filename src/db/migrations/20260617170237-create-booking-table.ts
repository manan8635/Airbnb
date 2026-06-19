import { QueryInterface , DataTypes} from "sequelize";

export default {
  async up (queryInterface :QueryInterface) {
   
    await queryInterface.createTable('Bookings',{
      id: {
        type : DataTypes.BIGINT,
        primaryKey : true ,
        autoIncrement : true 
      },

      // let's add public id for uuid management 
      // and it must be not null and unique when entering to db  , 
      // we r creating mgiration , so we will be focusing on what will db accept  

      public_id : {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        unique: true,
        allowNull: false
      },

      user_id : { 
        type : DataTypes.INTEGER,
        allowNull : false 
      },

      hotel_id : { 
        type: DataTypes.INTEGER,
        allowNull : false 
      },

      // now i have a dbt 
      // i guess user_id and hotel_id must be related to hotels and users table while writing in models -> associations 

      check_in_date : {
        type: DataTypes.DATEONLY,
        allowNull :false 
      },
      
      check_out_date : {
        type: DataTypes.DATEONLY,
        allowNull :false 
      },

      total_guests : {
        type: DataTypes.INTEGER,
        allowNull : false 
      },

      booking_amout : {
        type : DataTypes.DECIMAL(10,2),
        allowNull :false
      },

      status : { 
        type : DataTypes.ENUM ('PENDING', 'CONFIRMED', 'CANCELLED'),
        allowNull :false,
        defaultValue : 'PENDING'
      },

      createdAt  : {
        type : DataTypes.DATE,
        defaultValue : DataTypes.NOW
      },

      updatedAt  : {
        type : DataTypes.DATE,
        defaultValue : DataTypes.NOW
      }


    })
  },

  async down (queryInterface :QueryInterface) {
    
    await queryInterface.dropTable('Bookings')
  }
};
