create database trabalhodb;
use trabalhodb;

create table usuario(
id_usuario int primary key auto_increment,
nm_usuario varchar (20),
senha_usuario varchar (20)
);

create table adm(
id_adm int primary key auto_increment,
nm_adm varchar (20),
senha_adm varchar (20) 
);

create table login(
id_login int primary key auto_increment,
usuario varchar (20),
senha varchar (20),
id_usuario int,
foreign key (id_usuario) references usuario(id_usuario) on delete cascade
);

create table login_adm (
id_login_adm int primary key auto_increment,
usuario varchar (20),
senha varchar (20),
foreign key (id_adm) references adm(id_adm) on delete cascade
);

