// Docs: https://www.instantdb.com/docs/permissions

import type { InstantRules } from "@instantdb/react-native";

const rules = {

    $default : {
      allow : {
        $default : 'true'
      }
      
    },$users  : {
        allow : {
          view : 'auth.id ==  data.id',
          create : 'false',
          update : 'false',
          delete : 'false'
        }  
    }
} satisfies InstantRules;

export default rules;
