cmake_minimum_required(VERSION 4.0)

find_package(cmake-bare REQUIRED PATHS node_modules/cmake-bare)
find_package(cmake-fetch REQUIRED PATHS node_modules/cmake-fetch)
find_package(cmake-napi REQUIRED PATHS node_modules/cmake-napi)

project(bare_storage C)

fetch_package("github:holepunchto/libnapish#8cbfe78")

if(APPLE)
  enable_language(OBJCXX)

  fetch_package("github:holepunchto/libjstl#1890183")
endif()

add_bare_module(bare_storage)

if(APPLE)
  target_sources(
    ${bare_storage}
    PRIVATE
      binding.mm
  )

  target_link_libraries(
    ${bare_storage}
    PRIVATE
      jstl
      "-framework Foundation"
  )
else()
  target_sources(
    ${bare_storage}
    PRIVATE
      binding.c
  )
endif()

add_napi_module(bare_storage_node)

if(APPLE)
  target_sources(
    ${bare_storage_node}
    PRIVATE
      binding.mm
  )

  target_link_libraries(
    ${bare_storage_node}
    PRIVATE
      jstl
      "-framework Foundation"
  )
else()
  target_sources(
    ${bare_storage_node}
    PRIVATE
      binding.c
  )
endif()

target_link_libraries(
  ${bare_storage_node}
  PRIVATE
    napish::static
)
