function ExtendClass(clazz, csobj)
  if clazz == nil then
    xlua.setpeer(csobj, nil)
    
    return nil
  end
  local cls
  if type(clazz) == "string" then
    cls = require(clazz)
  elseif type(clazz) == "table" then
    cls = clazz
  else
    error("arg1 : clazz, expect nil or string or table")
  end
  return xlua.setpeer(csobj, setmetatable({__csobj = csobj}, cls), false)
end

local PROPERTY_ACCESS_META = {
  __index = function(t, k)
    local c = t.class
    repeat
      local f = rawget(c, k)
      if f then
        return f
      end
      f = rawget(c, "get_" .. k)
      if f then
        return f(t)
      end
      c = c.super
    until c == nil
  end,
  __newindex = function(t, k, v)
    local c = t.class
    repeat
      local setter = rawget(c, "set_" .. k)
      if setter then
        setter(t, v)
        return
      end
      c = c.super
    until c == nil
    rawset(t, k, v)
  end
}

function EnablePropertyAccess(obj)
  setmetatable(obj, PROPERTY_ACCESS_META)
end

function Class(classname, super)
  local cls = {__cname = classname}
  local superType = type(super)
  assert(superType == "nil" or superType == "table" or superType == "function", string.format("class() - create class \"%s\" with invalid super class type \"%s\"", classname, superType))
  if superType == "function" then
    assert(cls.__create == nil, string.format("class() - create class \"%s\" with more than one creating function", classname))
    cls.__create = super
  elseif superType == "table" then
    local csharp_type = typeof(super)
    if csharp_type then
      assert(cls.__create == nil, string.format("class() - create class \"%s\" with more than one creating function or native class", classname))
      cls.super = super
      
      function cls.__create(...)
        return super(...)
      end
    else
      cls.super = super
    end
  elseif superType ~= "nil" then
    error(string.format("class() - create class \"%s\" with invalid super type", classname), 0)
  end
  cls.__index = cls
  if not cls.__create and cls.super then
    setmetatable(cls, {
      __index = cls.super
    })
  end
  if not cls.ctor then
    function cls.ctor()
    end
  end
  
  function cls.new(...)
    local instance
    if cls.__create then
      instance = cls.__create(...)
    else
      instance = {}
    end
    if type(instance) == "userdata" then
      ExtendClass(cls, instance)
    else
      setmetatable(instance, cls)
    end
    instance.class = cls
    instance:ctor(...)
    return instance
  end
  
  function cls.IsSubClassOf(target)
    if cls == target then
      return false
    end
    if cls.super == target then
      return true
    end
    if cls.super and cls.super.IsSubClassOf then
      return cls.super.IsSubClassOf(target)
    end
    return false
  end
  
  return cls
end
